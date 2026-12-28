import { SystemRequirements, SystemSpec } from '../types/game';
import {
  UserHardwareProfile,
  CompatibilityEvaluation,
  ComponentComparisonResult,
  ComponentStatus,
} from '../types/compatibility';
import { HardwareMatch, findCpus, findGpus, isBuiltInGpu, slowestScoreForCores } from '../data/hardware';

/** Parts within this much of each other count as equal, because benchmark averages are not exact */
const TOLERANCE = 0.92;

/** Chrome never reports more than this, whatever the PC has */
const BROWSER_MEMORY_LIMIT_GB = 8;

const hasText = (spec?: SystemSpec) =>
  Boolean(spec && Object.values(spec).some((value) => typeof value === 'string' && value.trim() !== ''));

/** A requirement often lists alternatives, "GTX 1060 or RX 580". The slowest one is enough. */
const slowest = (matches: HardwareMatch[]): HardwareMatch | undefined =>
  matches.reduce<HardwareMatch | undefined>((low, match) => (!low || match.score < low.score ? match : low), undefined);

const fastest = (matches: HardwareMatch[]): HardwareMatch | undefined =>
  matches.reduce<HardwareMatch | undefined>((high, match) => (!high || match.score > high.score ? match : high), undefined);

/** Compares two benchmark-style scores with the minimum and recommended ones. */
function compareScores(score: number, minimum?: number, recommended?: number): ComponentStatus {
  if (minimum !== undefined && score < minimum * TOLERANCE) return 'below_minimum';
  if (recommended !== undefined && score < recommended * TOLERANCE) return minimum === undefined ? 'unknown' : 'below_recommended';
  return minimum === undefined && recommended === undefined ? 'unknown' : 'meets';
}

/**
 * Compares a PC with a game's published requirements.
 *
 * It never guesses in the game's favour: when the processor, graphics card or memory cannot be
 * identified, it asks for them instead of saying the game should run.
 */
export const compatibilityService = {
  evaluateCompatibility(
    requirements: SystemRequirements | undefined,
    profile: UserHardwareProfile
  ): CompatibilityEvaluation {
    const min = requirements?.minimum;
    const rec = requirements?.recommended;

    if (!hasText(min) && !hasText(rec)) {
      return {
        overallOutcome: 'INSUFFICIENT_DATA',
        headline: 'PC Requirements Unavailable',
        summary: 'This game has no published PC requirements, so there is nothing to compare your PC with.',
        details: ['This is not a problem with your PC. We do not guess requirements.'],
        comparisons: [],
        confidence: 'INSUFFICIENT',
        isComplete: false,
      };
    }

    const comparisons: ComponentComparisonResult[] = [];
    if (min?.processor || rec?.processor) comparisons.push(this.compareCPU(profile, min?.processor, rec?.processor));
    if (min?.graphics || rec?.graphics) comparisons.push(this.compareGPU(profile, min?.graphics, rec?.graphics));
    if (min?.memory || rec?.memory) comparisons.push(this.compareMemory(profile, min?.memory, rec?.memory));
    if (min?.storage || rec?.storage) comparisons.push(this.compareStorage(profile, min?.storage, rec?.storage));
    if (min?.os || rec?.os) comparisons.push(this.compareOS(profile, min?.os, rec?.os));
    if (min?.directX || rec?.directX) comparisons.push(this.compareDirectX(profile, min?.directX, rec?.directX));

    return this.synthesizeEvaluation(comparisons);
  },

  compareMemory(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const minGb = this.extractMemoryGb(minStr);
    const recGb = this.extractMemoryGb(recStr);
    const base = { component: 'RAM' as const, minimumValue: minStr, recommendedValue: recStr };

    if (profile.manualRamGb) {
      const ram = profile.manualRamGb;
      const status: ComponentStatus =
        minGb !== null && ram < minGb ? 'below_minimum' : recGb !== null && ram < recGb ? 'below_recommended' : 'meets';
      return {
        ...base,
        userValue: `${ram} GB (you entered)`,
        status,
        notes:
          status === 'below_minimum'
            ? `The minimum is ${minGb} GB.`
            : status === 'below_recommended'
              ? `Enough for the minimum, but ${recGb} GB is recommended.`
              : 'Enough memory.',
      };
    }

    const reported = profile.detected.deviceMemoryGb;
    if (!reported) {
      return {
        ...base,
        userValue: 'Not shown by your browser',
        status: 'unknown',
        needsInput: true,
        notes: 'Your browser does not show how much RAM you have. Enter it to compare.',
      };
    }

    // Browsers round the amount and stop counting at 8 GB, so it is only good for saying "enough"
    const userValue =
      reported >= BROWSER_MEMORY_LIMIT_GB ? `${reported} GB or more (browser estimate)` : `About ${reported} GB (browser estimate)`;
    const isApproximate = profile.detected.deviceMemoryApproximated;

    if (minGb !== null && reported < minGb) {
      const couldBeMore = isApproximate && (reported >= BROWSER_MEMORY_LIMIT_GB || reported * 1.5 >= minGb);
      return couldBeMore
        ? {
            ...base,
            userValue,
            status: 'unknown',
            needsInput: true,
            notes: `This game needs ${minGb} GB. Browsers do not report the exact amount, so please enter your RAM.`,
          }
        : { ...base, userValue, status: 'below_minimum', notes: `The minimum is ${minGb} GB.` };
    }
    if (recGb !== null && reported < recGb) {
      return {
        ...base,
        userValue,
        status: isApproximate ? 'likely' : 'below_recommended',
        notes: `Enough for the minimum. ${recGb} GB is recommended${isApproximate ? '; enter your RAM to check that too' : ''}.`,
      };
    }
    return { ...base, userValue, status: 'meets', notes: 'Enough memory.' };
  },

  compareCPU(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const minimum = slowest(findCpus(minStr ?? ''));
    const recommended = slowest(findCpus(recStr ?? ''));
    const base = { component: 'CPU' as const, minimumValue: minStr, recommendedValue: recStr };
    const manual = profile.manualCpu?.trim();

    if (!minimum && !recommended) {
      return {
        ...base,
        userValue: manual || 'Not compared',
        status: 'unknown',
        notes: 'The published requirement does not name a processor we can compare.',
      };
    }

    if (manual) {
      const cpu = fastest(findCpus(manual));
      if (!cpu) {
        return {
          ...base,
          userValue: `${manual} (you entered)`,
          status: 'unknown',
          needsInput: true,
          notes: 'We do not recognise this processor. Try the full name, for example "Core i5-12400" or "Ryzen 5 5600".',
        };
      }
      const status = compareScores(cpu.score, minimum?.score, recommended?.score);
      return {
        ...base,
        userValue: `${manual} (you entered)`,
        status,
        notes: this.describePart(status, minimum, recommended),
      };
    }

    const cores = profile.detected.cpuCores;
    const target = minimum ?? recommended!;
    if (cores && slowestScoreForCores(cores) >= target.score * TOLERANCE) {
      return {
        ...base,
        userValue: `${cores} logical cores`,
        status: 'likely',
        notes: `Browsers hide the processor's name, but one with ${cores} logical cores is usually at least as fast as the ${target.name}. Enter yours to be sure.`,
      };
    }
    return {
      ...base,
      userValue: cores ? `${cores} logical cores` : 'Not shown by your browser',
      status: 'unknown',
      needsInput: true,
      notes: 'Browsers hide the processor\'s name. Enter it to compare.',
    };
  },

  compareGPU(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const minimum = slowest(findGpus(minStr ?? ''));
    const recommended = slowest(findGpus(recStr ?? ''));
    const base = { component: 'GPU' as const, minimumValue: minStr, recommendedValue: recStr };
    const manual = profile.manualGpu?.trim();
    const detected = profile.detected.gpuRenderer;
    const text = manual || detected;
    const userValue = manual ? `${manual} (you entered)` : detected || 'Not shown by your browser';
    const gpu = text ? fastest(findGpus(text)) : undefined;

    if (!minimum && !recommended) {
      // For example "DirectX 9 compatible card with 512 MB": any card that runs a current browser's 3D graphics will do
      const wanted = `${minStr ?? ''} ${recStr ?? ''}`;
      const isBasic = /direct ?x|directx|\bdx ?\d|opengl|shader|\bsm ?\d|integrated|\b\d{2,4} ?mb\b/i.test(wanted);
      const vramGb = /\b([2-9]|1\d) ?gb\b/i.exec(minStr ?? '')?.[1];
      if (isBasic && !vramGb && (gpu || /webgl 2|webgpu/i.test(profile.detected.graphicsApi ?? ''))) {
        return { ...base, userValue, status: 'meets', notes: 'Your graphics support the basic features this game asks for.' };
      }
      return {
        ...base,
        userValue,
        status: 'unknown',
        notes: 'The published requirement does not name a graphics card we can compare. Check it against your own card.',
      };
    }

    if (!gpu) {
      return {
        ...base,
        userValue,
        status: 'unknown',
        needsInput: true,
        notes: text
          ? 'We do not recognise this graphics card. Try the full name, for example "RTX 3060" or "RX 6600".'
          : 'Your browser does not show your graphics card. Enter it to compare.',
      };
    }

    const status = compareScores(gpu.score, minimum?.score, recommended?.score);
    let notes = this.describePart(status, minimum, recommended);
    if (!manual && /or similar/i.test(detected ?? '')) {
      // Firefox only gives a family of cards
      return { ...base, userValue, status: 'unknown', needsInput: true, notes: 'Your browser only gives an approximate card. Enter the exact one to compare.' };
    }
    if (!manual && status === 'below_minimum' && isBuiltInGpu(detected ?? '')) {
      notes += ' Your browser is using the graphics built into the processor. If this PC also has a separate NVIDIA or AMD card, enter it.';
    }
    return { ...base, userValue, status, notes };
  },

  /** Explains the result for a processor or graphics card. */
  describePart(status: ComponentStatus, minimum?: HardwareMatch, recommended?: HardwareMatch): string {
    switch (status) {
      case 'below_minimum':
        return `Slower than the minimum (${minimum?.name}).`;
      case 'below_recommended':
        return `Fast enough for the minimum (${minimum?.name}), but slower than the recommended ${recommended?.name}.`;
      case 'meets':
        return recommended ? `At least as fast as the recommended ${recommended.name}.` : `At least as fast as the minimum (${minimum?.name}).`;
      default:
        return `Slower than the recommended ${recommended?.name}. No minimum is published.`;
    }
  },

  compareStorage(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const requiredGb = this.extractGb(minStr) ?? this.extractGb(recStr);
    const base = { component: 'Storage' as const, minimumValue: minStr, recommendedValue: recStr };
    const free = profile.manualStorageGb;

    if (free !== undefined && free > 0 && requiredGb !== null) {
      const enough = free >= requiredGb;
      return {
        ...base,
        userValue: `${free} GB free (you entered)`,
        status: enough ? 'meets' : 'below_minimum',
        notes: enough ? 'Enough free space.' : `This game needs ${requiredGb} GB of free space.`,
      };
    }
    return {
      ...base,
      userValue: 'Please check yourself',
      status: 'unknown',
      notes: `Browsers cannot see your disk.${requiredGb ? ` Make sure you have ${requiredGb >= 1 ? `${requiredGb} GB` : `${Math.round(requiredGb * 1024)} MB`} free.` : ''}`,
    };
  },

  compareOS(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const userOs = profile.manualOs || profile.detected.os;
    const base = { component: 'OS' as const, minimumValue: minStr, recommendedValue: recStr };

    if (!userOs || profile.detected.isMobile) {
      return { ...base, userValue: 'Not detected', status: 'unknown', notes: 'Check that the PC you will play on runs this version of Windows.' };
    }
    if (!/windows/i.test(userOs)) {
      return {
        ...base,
        userValue: userOs,
        status: 'below_minimum',
        notes: /linux/i.test(userOs)
          ? 'Published for Windows only. Some Windows games also run on Linux through Steam Play (Proton).'
          : 'Published for Windows only.',
      };
    }

    // The oldest version listed is enough: "Windows 7 / 8.1 / 10"
    const listed = [...(minStr ?? recStr ?? '').matchAll(/\b(xp|vista|7|8(?:\.1)?|10|11)\b/gi)].map(([, version]) =>
      /xp|vista/i.test(version) ? 6 : Number(version)
    );
    const needed = listed.length > 0 ? Math.min(...listed) : 0;
    const installed = Number(/windows (\d+(?:\.\d)?)/i.exec(userOs)?.[1] ?? 0);
    if (installed && installed < needed) {
      const mightBe11 = needed === 11 && /10 or 11/.test(userOs);
      return {
        ...base,
        userValue: userOs,
        status: mightBe11 ? 'unknown' : 'below_minimum',
        notes: mightBe11 ? 'This game needs Windows 11. Your browser does not show which version you have.' : `This game needs Windows ${needed}.`,
      };
    }
    return { ...base, userValue: userOs, status: 'meets', notes: 'Your version of Windows is supported.' };
  },

  compareDirectX(profile: UserHardwareProfile, minStr?: string, recStr?: string): ComponentComparisonResult {
    const base = { component: 'DirectX' as const, minimumValue: minStr, recommendedValue: recStr };
    const needed = Number(/\b(\d{1,2})(?:\.\d\w?)?\b/.exec(minStr ?? recStr ?? '')?.[1] ?? 0);
    const api = profile.detected.graphicsApi ?? '';
    const onWindows = /windows (?:10|11)/i.test(profile.detected.os ?? '') && !profile.detected.isMobile;

    // On Windows 10 and 11, browsers draw through DirectX: WebGPU needs DirectX 12 and WebGL 2 needs DirectX 11
    const supported = !onWindows ? 0 : /webgpu/i.test(api) ? 12 : /webgl 2/i.test(api) ? 11 : 0;
    if (supported && needed <= supported) {
      return { ...base, userValue: `DirectX ${supported} graphics`, status: 'meets', notes: 'Your graphics support this version.' };
    }
    return {
      ...base,
      userValue: onWindows ? 'Included with Windows' : 'Not detected',
      status: onWindows ? 'likely' : 'unknown',
      notes: onWindows
        ? 'Windows 10 and 11 include DirectX 12. Very old graphics cards may not support all of it.'
        : 'Windows 10 and 11 include DirectX 12.',
    };
  },

  /**
   * Turns the component results into one answer.
   */
  synthesizeEvaluation(comparisons: ComponentComparisonResult[]): CompatibilityEvaluation {
    const withStatus = (status: ComponentStatus) => comparisons.filter((c) => c.status === status);
    const describe = (c: ComponentComparisonResult) => `${c.component}: ${c.notes ?? c.userValue}`;
    const missing = comparisons.filter((c) => c.needsInput);
    const belowMinimum = withStatus('below_minimum');
    const belowRecommended = withStatus('below_recommended');
    const compared = comparisons.filter((c) => c.status !== 'unknown');

    if (belowMinimum.length > 0) {
      return {
        overallOutcome: 'DOES_NOT_MEET',
        headline: 'Does Not Meet Requirements',
        summary: 'Your PC is below at least one of the published minimum requirements.',
        details: belowMinimum.map(describe),
        comparisons,
        confidence: 'HIGH',
        isComplete: true,
      };
    }

    if (missing.length > 0 || compared.length === 0) {
      const parts = missing.map((c) => ({ CPU: 'processor', GPU: 'graphics card', RAM: 'RAM' })[c.component as 'CPU' | 'GPU' | 'RAM']);
      return {
        overallOutcome: 'INSUFFICIENT_DATA',
        headline: 'A Few More Details Needed',
        summary: parts.length
          ? `Nothing found so far rules this game out. Enter your ${parts.join(' and ').replace(/ and (?=.* and )/g, ', ')} to finish the check.`
          : 'The published requirements are not specific enough to compare with your PC.',
        details: missing.map(describe),
        comparisons,
        confidence: 'INSUFFICIENT',
        isComplete: false,
      };
    }

    if (belowRecommended.length > 0) {
      return {
        overallOutcome: 'MAY_REQUIRE_LOWER_SETTINGS',
        headline: 'May Require Lower Settings',
        summary: 'Your PC meets the published minimum, but is below what is recommended. Expect to use lower settings.',
        details: belowRecommended.map(describe),
        comparisons,
        confidence: 'ESTIMATE',
        isComplete: true,
      };
    }

    const uncertain = comparisons.filter((c) => c.status === 'likely' || c.status === 'unknown');
    return {
      overallOutcome: 'SHOULD_RUN',
      headline: 'Should Run',
      summary: 'Your PC appears good enough for this game, going by the published requirements.',
      details: uncertain.length > 0 ? uncertain.map(describe) : ['Everything we compared meets the published requirements.'],
      comparisons,
      confidence: uncertain.length > 0 ? 'ESTIMATE' : 'HIGH',
      isComplete: true,
    };
  },

  /**
   * Reads the memory a requirement asks for. "1 GB (XP) / 2 GB (Vista or 7)" gives 2, because
   * older versions of Windows no longer matter. "1 GB (2 GB recommended)" gives 1.
   */
  extractMemoryGb(str?: string): number | null {
    if (!str) return null;
    const amounts = [...str.matchAll(/(\d+(?:\.\d+)?)\s*(GB|MB)/gi)].map(([, value, unit]) =>
      /gb/i.test(unit) ? parseFloat(value) : parseFloat(value) / 1024
    );
    if (amounts.length === 0) return null;
    return /vista|windows 7|64-bit/i.test(str) && !/recommended/i.test(str) ? Math.max(...amounts) : amounts[0];
  },

  /**
   * Extracts GB number from strings like "16 GB RAM", "8GB", "512 MB".
   */
  extractGb(str?: string): number | null {
    const match = /(\d+(?:\.\d+)?)\s*(TB|GB|MB)/i.exec(str ?? '');
    if (!match) return null;
    const value = parseFloat(match[1]);
    return /tb/i.test(match[2]) ? value * 1024 : /mb/i.test(match[2]) ? value / 1024 : value;
  },
};
