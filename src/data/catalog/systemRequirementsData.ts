import { SystemRequirements } from '../../types/game';

/**
 * Published PC system requirements for titles in the GameVault catalogue.
 * ZERO FABRICATION RULE: only requirements published by Steam or the publisher are included.
 * Titles without published requirements are left out.
 * Total: 758 / 805
 * Last updated: 2026-12-24
 */
export const VERIFIED_SYSTEM_REQUIREMENTS: Record<string, SystemRequirements> = {
  "grand-theft-auto-v": {
    "minimum": {
      "os": "Windows 10 / 8.1 / 8 / 7 64-bit (SP1)",
      "processor": "Intel Core 2 Quad CPU Q6600 @ 2.40GHz / AMD Phenom 9850 Quad-Core @ 2.5GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA 9800 GT 1GB / AMD HD 4870 1GB",
      "directX": "Version 10",
      "storage": "72 GB available space"
    },
    "recommended": {
      "os": "Windows 10 / 8.1 / 8 / 7 64-bit (SP1)",
      "processor": "Intel Core i5 3470 @ 3.2GHz / AMD X8 FX-8350 @ 4GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB / AMD HD 7870 2GB",
      "directX": "Version 10",
      "storage": "72 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "grand-theft-auto-iv": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel Core 2 Duo 1.8GHz, AMD Athlon X2 64 2.4GHz",
      "memory": "1.5GB",
      "graphics": "256MB Nvidia 7900 / 256MB ATI X1900",
      "directX": "DirectX 9.0c Compliant Card",
      "storage": "22GB of Hard Disc Space"
    },
    "requirementsSource": "Steam"
  },
  "grand-theft-auto-san-andreas": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-6600K / AMD FX-6300",
      "memory": "8GB GB RAM",
      "graphics": "Nvidia GeForce GTX 760 2GB / AMD Radeon R9 280 3GB",
      "storage": "19 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-6600K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 4GB / AMD Radeon RX 570 4GB",
      "storage": "19 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "grand-theft-auto-vice-city": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-6600K / AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 760 2GB / AMD Radeon R9 280 3GB",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Processor: Intel Core i7-6600K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 4GB / AMD Radeon RX 570 4GB",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "grand-theft-auto-iii": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-6600K / AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 760 2GB / AMD Radeon R9 280 3GB",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-6600K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 4GB / AMD Radeon RX 570 4GB",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "red-dead-redemption-2": {
    "minimum": {
      "os": "Windows 10 - April 2018 Update (v1803)",
      "processor": "Intel Core i5-2500K / AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB",
      "directX": "Version 12",
      "storage": "150 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - April 2018 Update (v1803)",
      "processor": "Intel Core i7-4770K / AMD Ryzen 5 1500X",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB",
      "directX": "Version 12",
      "storage": "150 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "red-dead-redemption": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i5-4670 / AMD FX-9590",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 / AMD Radeon R7 360",
      "directX": "Version 12",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i5-8500 / AMD Ryzen 5 3500X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA RTX 2070 / AMD RX 5700 XT",
      "directX": "Version 12",
      "storage": "12 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "requirementsSource": "Steam"
  },
  "l-a-noire": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel CPUs - Dual Core 2.2 GHz to Quad Core 3.2GHz; AMD CPUS - Dual Core 2.4Ghz to Quad Core 3.2Ghz",
      "memory": "2GB to 8GB",
      "storage": "16GB Available",
      "graphics": "NVIDIA GeForce 8600 GT 512MB to NVIDIA GeForce GTX 580 1536MB or Radeon HD3000 512MB to Radeon HD 6850 1024MB"
    },
    "requirementsSource": "Steam"
  },
  "max-payne-2": {
    "minimum": {
      "os": "Microsoft Windows 2000/XP",
      "processor": "1Ghz PIII/Athlon or 1.2Ghz Celeron/Duron processor",
      "memory": "512MB RAM",
      "graphics": "64MB DirectX 9 compatible AGP graphics card with hardware T&L support",
      "directX": "DirectX 9.0",
      "storage": "1.5 GB hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "max-payne-3": {
    "minimum": {
      "os": "Windows 10 64 Bit",
      "processor": "Intel Dual Core 2.4 GHZ - i7 3930K 6 Core x 3.06 GHZ / AMD Dual Core 2.6 GHZ - FX-8150 8 Core x 3.6 GHZ",
      "memory": "2GB - 16GB RAM",
      "storage": "35GB of free HDD Space",
      "graphics": "NVIDIA 8600 GT 512MB VRAM – NVIDIA GeForce GTX 680 2GB VRAM / Radeon HD 3400 512MB VRAM - Radeon HD 7970 3GB VRAM"
    },
    "requirementsSource": "Steam"
  },
  "bully-scholarship-edition": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Pentium 4 (3+ GHZ) / AMD Athlon 3000+",
      "memory": "1 GB RAM",
      "graphics": "DirectX 9.0c Shader 3.0 supported, Nvidia 6800 or 7300 or better, ATI Radeon X1300 or better",
      "directX": "DirectX 9.0c",
      "storage": "4.7 GB free space"
    },
    "requirementsSource": "Steam"
  },
  "grand-theft-auto-v-enhanced": {
    "minimum": {
      "os": "Windows 10 (latest service pack)",
      "processor": "Intel Core i7-4770 | AMD FX-9590",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1630 (4GB VRAM) | AMD Radeon RX 6400 (4GB VRAM)",
      "storage": "105 GB available space",
      "additionalNotes": "SSD Required | Over time downloadable content and programming changes will change the system requirements for this game. Please refer to your hardware manufacturer and for current compatibility information. Some system components such as mobile chipsets, integrated, and AGP graphics cards may be incompatible. Unlisted specifications may not be supported by publisher. Other requirements: Installation and online play requires log-in to Rockstar Games account (minimum age varies) network; internet connection required for activation, online play, and periodic entitlement verification; software installations required including Rockstar Games Launcher, DirectX, Chromium, and Microsoft Visual C++ 2008 sp1 Redistributable Package, and authentication and verification software that recognizes certain hardware attributes for entitlement, digital rights management, anti-cheat and moderation software, system, and other support purposes. *Compatible PC and/or device required. 3D Audio via Windows Spatial Sound compatible audio systems"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i5-9600K | AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 (8GB VRAM) | AMD Radeon RX 6600XT (8GB VRAM)",
      "storage": "105 GB available space",
      "additionalNotes": "SSD with DirectStorage-compatibility"
    },
    "requirementsSource": "Steam"
  },
  "cyberpunk-2077": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7-6700 or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB or AMD Radeon RX 580 8GB",
      "directX": "Version 12",
      "storage": "70 GB SSD available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7-12700 or AMD Ryzen 7 7800X3D",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 SUPER or AMD Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "70 GB SSD available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Official publisher"
  },
  "cyberpunk-2077-phantom-liberty": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Core i7-6700 or Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "GeForce GTX 1060 6GB or Radeon RX 580 8GB or Arc A380",
      "directX": "Version 12",
      "storage": "35 GB available space",
      "additionalNotes": "Attention: see upcoming change to the requirements. Storage: 35 GB SSD. In this game you will encounter a variety of visual effects that may provide seizures or loss of consciousness in a minority of people. If you or someone you know experiences any of the above symptoms while playing, stop and seek medical attention immediately."
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Core i7-12700 or Ryzen 7 7800X3D",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2060 SUPER or Radeon RX 5700 XT or Arc A770",
      "directX": "Version 12",
      "storage": "35 GB available space",
      "additionalNotes": "Storage: 35 GB SSD"
    },
    "requirementsSource": "Steam"
  },
  "the-witcher-3-wild-hunt": {
    "minimum": {
      "os": "64-bit Windows 7, 8 (8.1) or 10",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7, 8 (8.1) or 10",
      "processor": "Intel CPU Core i7 3770 3.4 GHz / AMD CPU FX-8350 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 770 / AMD GPU Radeon R9 290",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "the-witcher-2-assassins-of-kings": {
    "minimum": {
      "os": "Windows XP/Vista/7",
      "processor": "Intel 2.2 GHz Dual-Core or AMD 2.5 GHz Dual-Core",
      "memory": "1.5 GB (Win XP), 2GB (Win Vista/Win 7)",
      "graphics": "GeForce 8800 (512 MB) or Radeon HD3850 (512 MB). Resolution: 1280x720.",
      "directX": "DirectX 9.29 has to be installed.",
      "storage": "25GB"
    },
    "recommended": {
      "os": "Windows XP/Vista/7",
      "processor": "Intel or AMD Quad-Core",
      "memory": "3 GB (Win XP), 4GB (Win Vista/Win 7)",
      "graphics": "GeForce 260 (1 GB) or Radeon HD 4850 (1 GB). Resolution: 1440x900.",
      "directX": "DirectX 9.29 has to be installed.",
      "storage": "25GB"
    },
    "requirementsSource": "Steam"
  },
  "the-witcher-enhanced-edition": {
    "minimum": {
      "directX": "DirectX 9.0c (included) or higher",
      "processor": "Intel Pentium 4 2.4 GHz or Athlon 64 +2800 (Intel Pentium 4 3.0 GHz or AMD Athlon 64 +3000 recommended). Athlon XP series, such as the Athlon XP +2400, is not supported",
      "graphics": "NVIDIA GeForce 6600 or ATI Radeon 9800 or better (NVIDIA GeForce 7800 GTX or ATI Radeon X1950 XT or better recommended)",
      "memory": "1 GB RAM (2 GB RAM recommended)",
      "storage": "15 GB Free"
    },
    "requirementsSource": "Steam"
  },
  "elden-ring": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 or AMD Ryzen 3 3300X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB or AMD Radeon RX 580 4GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "Intel Core i7-8700K or AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 8GB or AMD Radeon RX Vega 56 8GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "elden-ring-nightreign": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-10600 / AMD RYZEN 5 5500",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB",
      "directX": "Version 12",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i5-11500 / AMD RYZEN 5 5600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 8GB / AMD Radeon RX Vega-56 8GB",
      "directX": "Version 12",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dark-souls-remastered": {
    "minimum": {
      "os": "Windows 7 64-bit, Service Pack 1",
      "processor": "Intel Core i5-2300 2.8 GHz / AMD FX-6300, 3.5 GHz",
      "memory": "6 GB RAM",
      "graphics": "GeForce GTX 460, 1 GB / Radeon HD 6870, 1 GB",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "Low Settings, 60 FPS @ 1080p"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4570 3.2 GHz / AMD FX-8350 4.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 660, 2 GB / Radeon HD 7870, 2 GB",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "High Settings, 60 FPS @ 1080p"
    },
    "requirementsSource": "Steam"
  },
  "dark-souls-ii": {
    "minimum": {
      "os": "Windows Vista SP2, Windows 7 SP1, Windows 8",
      "processor": "AMD Phenom II X2 555 3.2Ghz or Intel Pentium Core 2 Duo E8500 3.17Ghz",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 9600GT, ATI Radeon HD 5870",
      "directX": "Version 9.0c",
      "storage": "12 GB available space",
      "additionalNotes": "Controller support: Microsoft Xbox 360 Controller for Windows (or equivalent) recommended"
    },
    "recommended": {
      "os": "Windows 7 SP1, Windows 8",
      "processor": "Intel CoreTM i3 2100 3.10GHz or AMD A8 3870K 3.0GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 or ATI Radeon HD 6870 or higher",
      "directX": "Version 9.0c",
      "storage": "15 GB available space",
      "additionalNotes": "Controller support: Microsoft Xbox 360 Controller for Windows (or equivalent) recommended"
    },
    "requirementsSource": "Steam"
  },
  "dark-souls-iii": {
    "minimum": {
      "os": "Windows 7 SP1 64bit, Windows 8.1 64bit Windows 10 64bit",
      "processor": "Intel Core i3-2100 / AMD FX-6300",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti / ATI Radeon HD 7950",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Internet connection required for online play and product activation"
    },
    "recommended": {
      "os": "Windows 7 SP1 64bit, Windows 8.1 64bit Windows 10 64bit",
      "processor": "Intel Core i7-3770 / AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 / ATI Radeon R9 series",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Internet connection required for online play and product activation"
    },
    "requirementsSource": "Steam"
  },
  "sekiro-shadows-die-twice": {
    "minimum": {
      "os": "Windows 7 64-bit | Windows 8 64-bit | Windows 10 64-bit",
      "processor": "Intel Core i3-2100 | AMD FX-6300",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 | AMD Radeon HD 7950",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit | Windows 8 64-bit | Windows 10 64-bit",
      "processor": "Intel Core i5-2500K | AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 | AMD Radeon RX 570",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lies-of-p": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "AMD Ryzen 3 1200／Intel Core i3-6300",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560 4GB / NVIDIA GeForce GTX 960 4GB",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "AMD Ryzen 3 1200／Intel Core i3-6300",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6500 XT 4GB / NVIDIA GeForce GTX 1660 6GB",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "black-myth-wukong": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-8400 / AMD Ryzen 5 1600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB",
      "directX": "Version 12",
      "storage": "130 GB available space",
      "additionalNotes": "SSD is recommended."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7-9700 / AMD Ryzen 5 5500",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT / INTEL Arc A750",
      "directX": "Version 12",
      "storage": "130 GB available space",
      "additionalNotes": "SSD is required."
    },
    "requirementsSource": "Official publisher"
  },
  "baldurs-gate-3": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5-4690 / AMD FX 8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 970 / AMD RX 480 (4GB+ VRAM)",
      "directX": "Version 11",
      "storage": "150 GB available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i7 8700K / AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2060 Super / AMD RX 5700 XT (8GB+ VRAM)",
      "directX": "Version 11",
      "storage": "150 GB available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Official publisher"
  },
  "divinity-original-sin-2": {
    "minimum": {
      "os": "Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i5 or equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 550 or ATI Radeon HD 6XXX or higher",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Minimum requirements may change during development."
    },
    "recommended": {
      "os": "Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i7 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 or AMD R9 280",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Recommended requirements may change during development."
    },
    "requirementsSource": "Steam"
  },
  "dragon-age-origins": {
    "minimum": {
      "os": "Windows XP (SP3) or Windows Vista (SP1) or Windows 7",
      "processor": "Intel Core 2 Single 1.6 Ghz Processor (or equivalent) or AMD 64 2.0 GHz Processor (or equivalent)",
      "memory": "1GB (1.5 GB Vista and Windows 7)",
      "graphics": "ATI Radeon X850 256MB or NVIDIA GeForce 6600 GT 128MB or greater (Windows Vista: Radeon X1550 256 MB or NVidia GeForce 7600GT 256MB)",
      "directX": "DirectX (November 2007)",
      "storage": "20 GB HD space"
    },
    "recommended": {
      "os": "Windows XP (SP3) or Windows Vista (SP1) or Windows 7",
      "processor": "Intel Core 2 Duo 2.4 Ghz or AMD Phenom II X2 Dual-Core 2.7 Ghz Processor or equivalent",
      "memory": "2 GB (3GB Vista and Windows 7)",
      "graphics": "ATI 3850 512 MB or NVidia 8800GTS 512MB or greater",
      "directX": "DirectX (November 2007)",
      "storage": "20 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "dragon-age-ii": {
    "minimum": {
      "os": "Windows Vista with SP3, SP2 or windows 7",
      "processor": "Intel Core 2 Duo (or equivalent) running at 1.8 GHz or greater; AMD Athlon 64 X2 (or equivalent) running at 1.8 GHz or greater",
      "memory": "1 GB RAM",
      "graphics": "ATI Radeon HD 2600 Pro 256 MB; NVIDIA GeForce 7900 GS 256 MB cards",
      "directX": "Version 9.0c",
      "storage": "7 GB available space"
    },
    "recommended": {
      "os": "Windows Vista with SP3, SP2 or windows 7",
      "processor": "Intel Core 2 Quad 2.4 GHz Processor or equivalent; AMD Phenom II X3 Triple core 2.8 GHz or equivalent",
      "memory": "2 GB RAM",
      "graphics": "ATI 3850 512 MB or greater; NVIDIA 8800 GTS 512 MB or greater",
      "directX": "Version 11",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mass-effect-legendary-edition": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5 3570 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "GPU: NVIDIA GTX 760, AMD Radeon 7970 / R9280X GPU RAM: 2 GB Video Memory",
      "directX": "Version 11",
      "storage": "120 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7-7700 or AMD Ryzen 7 3700X",
      "memory": "16 GB RAM",
      "graphics": "GPU: NVIDIA GTX 1070 / RTX 200, Radeon Vega 56, GPU RAM: 4 GB Video Memory",
      "directX": "Version 11",
      "storage": "120 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mass-effect-andromeda": {
    "minimum": {
      "os": "64-bit Windows 7, Windows 8.1 and Windows 10",
      "processor": "Intel Core i5 3570 or AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB, AMD Radeon 7850 2GB",
      "directX": "Version 11",
      "storage": "55 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7, Windows 8.1 and Windows 10",
      "processor": "Intel Core i7-4790 or AMD FX-8350",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 3GB, AMD RX 480 4GB",
      "directX": "Version 11",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-jedi-fallen-order": {
    "minimum": {
      "os": "64-bit Windows 7/8.1/10",
      "processor": "AMD FX-6100/Intel i3-3220 or Equivalent",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon HD 7750, NVIDIA GeForce GTX 650 or Equivalent",
      "directX": "Version 11",
      "storage": "55 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7/8.1/10",
      "processor": "AMD Ryzen 7 1700/Intel i7-6700K or Equivalent",
      "memory": "16 GB RAM",
      "graphics": "AMD RX Vega 56, Nvidia GTX 1070/GTX1660Ti or Equivalent",
      "directX": "Version 11",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-jedi-survivor": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "4 core / 8 threads | Intel Core i7-7700 | Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "8GB VRAM | GTX 1070 | Radeon RX 580",
      "directX": "Version 12",
      "storage": "155 GB available space",
      "additionalNotes": "Internet required for non-optional patching, no online play."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "4 core / 8 threads | Intel Core i5 11600K | Ryzen 5 5600X",
      "memory": "16 GB RAM",
      "graphics": "8GB VRAM | RTX2070 | RX 6700 XT",
      "directX": "Version 12",
      "storage": "155 GB available space",
      "additionalNotes": "Internet required for non-optional patching, no online play."
    },
    "requirementsSource": "Steam"
  },
  "kingdom-come-deliverance": {
    "minimum": {
      "os": "OS 64-bit Windows 7 or 64-bit Windows 8 (8.1) or Windows 10",
      "processor": "Intel CPU Core i5-2500K 3.3GHz, AMD CPU Phenom II X4 940",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 660, AMD GPU Radeon HD 7870",
      "directX": "Version 11",
      "storage": "70 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "recommended": {
      "os": "OS 64-bit Windows 7 or 64-bit Windows 8 (8.1) or Windows 10",
      "processor": "Intel CPU Core i7 3770 3,4 GHz, AMD CPU AMD FX-8350 4 GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 1060, AMD GPU Radeon RX 580",
      "directX": "Version 11",
      "storage": "90 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "requirementsSource": "Steam"
  },
  "kingdom-come-deliverance-ii": {
    "minimum": {
      "os": "Windows 10 64-bit (or newer)",
      "processor": "Intel Core i5-8400, AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6GB), AMD Radeon RX 580",
      "storage": "100 GB available space",
      "additionalNotes": "SSD required"
    },
    "recommended": {
      "os": "Windows 10 64-bit (or newer)",
      "processor": "Intel Core i7-13700K, AMD Ryzen 7 7800X3D",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA GeForce RTX 4070, AMD Radeon RX 7800 XT",
      "storage": "100 GB available space",
      "additionalNotes": "SSD required"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-origins": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5-2400s @ 2.5 GHz or AMD FX-6350 @ 3.9 GHz or equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD R9 270 (2048 MB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "Video Preset: Lowest (720p). Game contains Denuvo and VMProtect anti-piracy technology."
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7- 3770 @ 3.5 GHz or AMD FX-8350 @ 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD R9 280X (3GB VRAM with Shader Model 5.0 or better)",
      "storage": "42 GB available space",
      "additionalNotes": "Video Preset: High (1080p). Game contains Denuvo and VMProtect anti-piracy technology."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-odyssey": {
    "minimum": {
      "os": "Windows 10 (64bit versions only)",
      "processor": "AMD FX 6300 @ 3.8 GHz, Ryzen 3 - 1200, Intel Core i5 2400 @ 3.1 GHz (MORE DETAILS HERE)",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 285, NVIDIA GeForce GTX 660 (2GB VRAM with Shader Model 5.0) (MORE DETAILS HERE)",
      "directX": "Version 11",
      "storage": "46+ GB available space",
      "additionalNotes": "Video Preset: Lowest (720p)"
    },
    "recommended": {
      "os": "Windows 10 (64bit versions only)",
      "processor": "AMD FX-8350 @ 4.0 GHz, Ryzen 5 - 1400, Intel Core i7-3770 @ 3.5 GHz or better (MORE DETAILS HERE)",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 290, NVIDIA GeForce GTX 970 (4GB VRAM with Shader Model 5.0) or better (MORE DETAILS HERE)",
      "storage": "46+ GB available space",
      "additionalNotes": "Video Preset: High (1080p)"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-valhalla": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 3 1200 @ 3.1 GHz / Intel i5-4460 @ 3.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "AMD R9 380 (4 GB) / NVIDIA GeForce GTX 960 (4 GB)",
      "directX": "Version 12",
      "storage": "160 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 5 1600 @ 3.2 GHz / Intel i7-4790 @ 3.6 GHz",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 570 (8 GB) / NVIDIA GeForce GTX 1060 (6 GB)",
      "directX": "Version 12",
      "storage": "160 GB available space SSD"
    },
    "requirementsSource": "Official publisher"
  },
  "assassins-creed-mirage": {
    "minimum": {
      "os": "Windows 10/11",
      "processor": "INTEL Core i7-4790K (INTEL Core i5-8400 for Intel ARC with Rebar) / Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "Intel Arc A380 (6 GB) / NVIDIA GeForce GTX 1060 (6 GB) / AMD Radeon RX 570 (4 GB)",
      "directX": "Version 12",
      "storage": "40 GB available space",
      "additionalNotes": "Video Preset: Low / Target: 30 fps"
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "Intel Core i7-8700K / AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "Intel Arc A750 (8 GB) / NVIDIA GeForce GTX 1660 Ti (6 GB) / AMD Radeon RX 5600 XT (6 GB)",
      "directX": "Version 12",
      "storage": "40 GB available space",
      "additionalNotes": "Video Preset: High / Target: 60 fps"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-shadows": {
    "minimum": {
      "os": "Windows 10/11",
      "processor": "INTEL Core TM i7 8700K AMD RYZEN 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GEFORCE GTX 1650 4GB / AMD RX-5500 XT 8GB / INTEL ARC TM A380 6GB (REBAR ON)\"",
      "directX": "Version 12",
      "storage": "115 GB available space",
      "additionalNotes": "The game must be installed on a SSD."
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "Intel Core i5 11600k/AMD Ryzen 5 5600x",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce RTX 3060Ti 8GB/AMD Radeon RX 6700 XT 12GB/Intel Arc B580 12GB (REBAR ON)",
      "directX": "Version 12",
      "storage": "115 GB available space",
      "additionalNotes": "The game must be installed on a SSD."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-iv-black-flag": {
    "minimum": {
      "os": "Windows Vista SP2",
      "processor": "Intel Core2Quad Q8400 @ 2.6 GHz or AMD Athlon II X4 620 @ 2.6 GHz",
      "memory": "2 GB RAM",
      "graphics": "Nvidia Geforce GTX 260 or AMD Radeon HD 4870 (512MB VRAM with shader Model 4.0 or higher)",
      "storage": "30 GB available space",
      "additionalNotes": "Windows-Compatible keyboard and mouse required, controller optional."
    },
    "recommended": {
      "os": "Windows Vista SP2",
      "processor": "Intel Core i5 2400S @ 2.5 GHz or better or AMD Phenom II x4 940 @ 3.0 GHz",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 470 or AMD Radeon HD 5850 (1024MB VRAM with Shader Model 5.0) or better",
      "storage": "30 GB available space",
      "additionalNotes": "Supported video cards at the time of release: Nvidia GeForce GTX 260 or better and GeForce GTX 400, GTX 500, GTX 600 and GTX 700 series. AMD Radeon HD4870 or better and Radeon HD5000, HD6000 and HD7000 series. Note: Latest GeForce drivers tested: 327.23 for all series. Latest Radeon drivers tested: 13.1 for Radeon HD4000, 13.4 for Radeon HD5000, HD6000 and HD7000 series on Vista and 13.9 for Radeon HD5000, HD6000 and HD7000 series on Win7 and Win8. Laptop versions of these cards may work but are NOT officially supported."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-unity": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5-2500K @ 3.3 GHz or AMD FX-8350 @ 4.0 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 680 or AMD Radeon HD 7970 (2 GB VRAM)",
      "storage": "50 GB available space",
      "additionalNotes": "Windows-compatible keyboard and mouse required, optional controller"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7-3770 @ 3.4 GHz or AMD FX-8350 @ 4.0 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 or AMD Radeon R9 290X (3 GB VRAM)",
      "storage": "50 GB available space",
      "additionalNotes": "Supported video cards at the time of release: NVIDIA GeForce GTX 680 or better, GeForce GTX 700 series; AMD Radeon HD7970 or better, Radeon R9 200 series Note: Laptop versions of these cards may work but are NOT officially supported."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-syndicate": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5 2400s @ 2.5 GHz / AMD FX 6350 @ 3.9 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / AMD Radeon R9 270 (2GB VRAM with Shader Model 5.0)"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7 3770 @ 3.5 GHz / AMD FX 8350 @ 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (4GB) or the newer GTX 970 (4GB) / AMD Radeon R9 280X (3GB of VRAM) or better",
      "additionalNotes": "Technical Notice from the developer: For a recommended experience, the game requires a video card with at least 3GB of VRAM when playing at a full HD resolution. While we encourage you to fiddle with the advanced options to fully customize your gaming experience, please keep an eye out for the VRAM meter usage when you adjust these settings."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-ii": {
    "minimum": {
      "os": "Windows XP (32-64 bits) /Windows Vista(32-64 bits) *",
      "processor": "Intel Core 2 Duo 1.8 GHZ or AMD Athlon X2 64 2.4GHZ",
      "memory": "1.5 GB Windows XP / 2 GB Windows Vista - Windows 7",
      "graphics": "256 MB DirectX 9.0–compliant card with Shader Model 3.0 or higher (see supported list)",
      "directX": "DirectX 9.0",
      "storage": "8 GB free space"
    },
    "recommended": {
      "os": "Windows XP (32-64 bits) /Windows Vista(32-64 bits) *",
      "processor": "Intel Core 2 Duo E6700 2.6 GHz or AMD Athlon 64 X2 6000+ or better",
      "memory": "1.5 GB Windows XP / 2 GB Windows Vista - Windows 7",
      "graphics": "GeForce 8800 GT or ATI Radeon HD 4700 or better",
      "directX": "DirectX 9.0",
      "storage": "8 GB free space"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-brotherhood": {
    "minimum": {
      "os": "Windows XP (32-64 bits) /Windows Vista(32-64 bits)",
      "processor": "Intel Core 2 Duo 1.8 GHZ or AMD Athlon X2 64 2.4GHZ",
      "memory": "1.5 GB Windows XP / 2 GB Windows Vista - Windows 7",
      "graphics": "256 MB DirectX 9.0–compliant card with Shader Model 3.0 or higher (see supported list*)",
      "directX": "9.0",
      "storage": "8 GB"
    },
    "recommended": {
      "os": "Windows XP (32-64 bits) /Windows Vista(32-64 bits)",
      "processor": "Intel Core 2 Duo E6700 2.6 GHz or AMD Athlon 64 X2 6000+ or better",
      "memory": "1.5 GB Windows XP / 2 GB Windows Vista - Windows 7",
      "graphics": "GeForce 8800 GT or ATI Radeon HD 4700 or better",
      "directX": "9.0",
      "storage": "8 GB"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-revelations": {
    "minimum": {
      "os": "Windows XP SP3 / Windows Vista SP2",
      "processor": "Intel Core2 Duo E4400 @ 2.0 GHz or AMD Athlon 64 X2 4000+ @ 2.1GHz",
      "memory": "1.5 GB Windows XP / 2 GB Windows Vista, 7",
      "graphics": "256 MB DirectX 9.0–compliant card with Shader Model 4.0 or higher (see supported list)*",
      "directX": "DirectX June2010 or newer",
      "storage": "12 GB"
    },
    "recommended": {
      "os": "Windows XP SP3 / Windows Vista SP2",
      "processor": "Intel Core2 Duo E6700 @ 2.6 GHz or AMD Athlon 64 X2 6000+ @ 3.0 GHz or better",
      "memory": "2 GB Windows XP / Windows Vista / Windows 7",
      "graphics": "512 MB DirectX 9.0–compliant card with Shader Model 5.0 or higher (see supported list)*",
      "directX": "DirectX June2010 or newer",
      "storage": "12 GB"
    },
    "requirementsSource": "Steam"
  },
  "far-cry-3": {
    "minimum": {
      "os": "Windows XP, Windows Vista",
      "processor": "Intel Core2 Duo E6700 @ 2.6 GHz or AMD Athlon64 X2 6000+ @ 3.0Ghz or better",
      "memory": "4 GB RAM",
      "graphics": "512MB Video RAM (1GB Video RAM), DirectX9c (DirectX11) Shader Model 3.0 (Shader Model 5.0)",
      "directX": "9.0c",
      "storage": "15 GB HD space"
    },
    "recommended": {
      "memory": "4 GB RAM",
      "graphics": "512MB Video RAM (1GB Video RAM), DirectX9c (DirectX11) Shader Model 3.0 (Shader Model 5.0)",
      "directX": "11",
      "storage": "15 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "far-cry-4": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "2.6 GHz Intel Core i5-750 or 3.2 GHz AMD Phenom II X4 955",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 or AMD Radeon HD5850 (1 GB VRAM)",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Windows-compatible keyboard, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "recommended": {
      "os": "Windows 10 (64-bit)",
      "processor": "2.5 GHz Intel Core i5-2400S or 4.0 GHz AMD FX-8350 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 680 or AMD Radeon R9 290X or better (2 GB VRAM)",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Supported video cards at the time of release: NVIDIA GeForce GTX 460 or better, GeForce GTX 700 series; AMD Radeon HD5850 or better, Radeon R9 series. Note: Laptop versions of these cards may work but are NOT officially supported."
    },
    "requirementsSource": "Steam"
  },
  "far-cry-5": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5-2400 @ 3.1 GHz or AMD FX-6300 @ 3.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or AMD R9 270 (2GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 9.0c",
      "storage": "40 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology, and Denuvo and VMProtect anti-tamper technology."
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7-4770 @ 3.4 GHz or AMD Ryzen 5 1600 @ 3.2 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD R9 290X (4GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 9.0c",
      "storage": "40 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology, and Denuvo and VMProtect anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "far-cry-6": {
    "minimum": {
      "os": "Windows 10 (20H1 or newer) - 64-bit",
      "processor": "AMD Ryzen 3 1200 @ 3.1 GHz / Intel Core i5-4460 @ 3.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 460 (4 GB) / NVIDIA GeForce GTX 960 (4 GB)",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (20H1 or newer) - 64-bit",
      "processor": "AMD Ryzen 5 3600X @ 3.8 GHz / Intel Core i7-7700 @ 3.6 GHz",
      "memory": "16 GB RAM",
      "graphics": "AMD RX Vega 64 (8 GB) / NVIDIA GeForce GTX 1080 (8 GB)",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "far-cry-new-dawn": {
    "minimum": {
      "os": "Windows 10 (64bit versions only)",
      "processor": "Intel Core i5 2400 @ 3.1 GHz or AMD FX 6350 @ 3.9 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 (2GB) or AMD Radeon R9 270X (2GB) or better",
      "storage": "30 GB available space",
      "additionalNotes": "PERIPHERALS: Windows-compatible keyboard, mouse, headset"
    },
    "recommended": {
      "os": "Windows 10 (64bit versions only)",
      "processor": "Intel Core i7-4790 @ 3.6 GHz or AMD Ryzen 5 1600 @ 3.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 (4GB) or AMD Radeon R9 290X (4GB) or better",
      "storage": "30 GB available space",
      "additionalNotes": "Windows-compatible keyboard, mouse, headset"
    },
    "requirementsSource": "Steam"
  },
  "far-cry-primal": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i3-550 | AMD Phenom II X4 955 or equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 (1GB VRAM) | AMD Radeon HD 5770 (1GB VRAM) or equivalent",
      "storage": "20 GB available space",
      "additionalNotes": "Windows-compatible keyboard, mouse, headset, optional controller. Supported Video Cards at Time of Release: AMD Radeon HD 5770 (1 GB VRAM) or better, HD 7000 / 200 / 300 / Fury X series, NVIDIA GeForce GTX 460 (1 GB VRAM) or better, GTX 500 / 600 / 700 / 900 / TITAN series. Note: This product supports 64-bit operating systems only. Laptop versions of these cards may work, but are not officially supported. For the most up-to-date requirement listings, please visit the FAQ on our support website at . HIGH SPEED INTERNET ACCESS AND A VALID UPLAY ACCOUNT REQUIRED TO ACTIVATE THE GAME AFTER INSTALLATION, TO AUTHENTICATE YOUR SYSTEM AND CONTINUE GAMEPLAY AFTER ANY RE-ACTIVATION, TO ACCESS ONLINE FEATURES AND TO UNLOCK EXCLUSIVE CONTENT. SUCH CONTENT MAY ONLY BE UNLOCKED ONE SINGLE TIME WITH A UNIQUE KEY. YOU MUST BE AT LEAST 13 TO CREATE A UPLAY ACCOUNT WITHOUT PARENTAL CONSENT. UBISOFT MAY CANCEL ACCESS TO ONE OR MORE SPECIFIC ONLINE FEATURES UPON 30-DAYS PRIOR NOTICE, PUBLISHED AT . Game contains Denuvo anti-tamper technology."
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7-2600K | AMD FX-8350 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 | AMD Radeon R9 280X or equivalent",
      "storage": "20 GB available space",
      "additionalNotes": "Windows-compatible keyboard, mouse, headset, optional controller. Supported Video Cards at Time of Release: AMD Radeon HD 5770 (1 GB VRAM) or better, HD 7000 / 200 / 300 / Fury X series, NVIDIA GeForce GTX 460 (1 GB VRAM) or better, GTX 500 / 600 / 700 / 900 / TITAN series. Note: This product supports 64-bit operating systems only. Laptop versions of these cards may work, but are not officially supported. For the most up-to-date requirement listings, please visit the FAQ on our support website at . HIGH SPEED INTERNET ACCESS AND A VALID UPLAY ACCOUNT REQUIRED TO ACTIVATE THE GAME AFTER INSTALLATION, TO AUTHENTICATE YOUR SYSTEM AND CONTINUE GAMEPLAY AFTER ANY RE-ACTIVATION, TO ACCESS ONLINE FEATURES AND TO UNLOCK EXCLUSIVE CONTENT. SUCH CONTENT MAY ONLY BE UNLOCKED ONE SINGLE TIME WITH A UNIQUE KEY. YOU MUST BE AT LEAST 13 TO CREATE A UPLAY ACCOUNT WITHOUT PARENTAL CONSENT. UBISOFT MAY CANCEL ACCESS TO ONE OR MORE SPECIFIC ONLINE FEATURES UPON 30-DAYS PRIOR NOTICE, PUBLISHED AT . Game contains Denuvo anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "far-cry-2": {
    "minimum": {
      "processor": "Pentium 4 3.2 Ghz, Pentium D 2.66 Ghz, AMD Athlon 64 3500+ or better",
      "memory": "1 GB",
      "graphics": "256 MB, Shader Model 3 required, NVidia 6800 or ATI X1650 or better*",
      "storage": "3.5 GB (Multiple saves and user created maps will increase the amount of needed hard disk space.)"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo Family, AMD 64 X2 5200+, AMD Phenom or better",
      "memory": "2 GB RAM",
      "graphics": "512 MB, NVidia 8600 GTS or better, ATI X1900 or better*"
    },
    "requirementsSource": "Steam"
  },
  "watch-dogs": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core 2 Quad Q8400 @ 2.66Ghz or AMD Phenom II X4 940 @ 3.0Ghz",
      "memory": "6 GB RAM",
      "graphics": "DirectX 11 graphics card with 1 GB Video RAM - Nvidia Geforce GTX 460 or AMD Radeon HD 5770",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Broadband connection and service required for multiplayer mode. Supported Video Cards at Time of Release: nVidia GeForce GTX460 or better, GT500, GT600, GT700 series; AMD Radeon HD5850 or better, HD6000, HD7000, R7 and R9 series Intel Iris Pro HD 5200"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Eight core - Intel Core i7-3770 @3.5 GHz or AMD FX-8350 X8 @ 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "DirectX 11 graphics card with 2 GB Video RAM - Nvidia Geforce GTX 560 ti or AMD Radeon HD 7850",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Broadband connection and service required for multiplayer mode. Supported Video Cards at Time of Release: nVidia GeForce GTX460 or better, GT500, GT600, GT700 series; AMD Radeon HD5850 or better, HD6000, HD7000, R7 and R9 series Intel Iris Pro HD 5200"
    },
    "requirementsSource": "Steam"
  },
  "watch-dogs-2": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5 2400s @ 2.5 GHz, AMD FX 6120 @ 3.5 GHz or better",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 with 2 GB VRAM or AMD Radeon HD 7870, with 2 GB VRAM or better - See supported List*",
      "storage": "27 GB available space",
      "additionalNotes": "Minimum specs above for 720p , 30+ FPS, Low graphic settings // Periphericals: Microsoft Xbox One Controller, DUALSHOCK 4 Controller, Windows-compatible keyboard, mouse, optional controller / Multiplayer: 256 kbps or faster broadband connection / Note: This product supports 64-bit operating systems only. Laptop versions of these cards may work, but are not officially supported. For the most up-to-date requirement listings, please visit the FAQ on our support website at . High speed internet access and a valid Ubisoft account are required to activate the game after installation, to authenticate your system and continue gameplay after any re-activation, access online features, play online or unlock exclusive content. Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5 3470 @ 3.2 GHz, AMD FX 8120 @ 3.9 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 | AMD Radeon R9 290, with 3GB VRAM or better - See supported List*",
      "storage": "27 GB available space",
      "additionalNotes": "Recommended specs above for 1080p , 30+ FPS, High graphic settings // SUPPORTED VIDEO CARDS AT TIME OF RELEASE: • NVIDIA GeForce GTX600 Series: GTX660 or better / GeForce GTX700 Series: GTX760 or better / GeForce GTX900 Series: GTX950 or better / GeForce GTX1000 Series: GTX1060 or better. • AMD Radeon HD 7000 series: Radeon HD7870 or better / Radeon 200 series: Radeon R9 270 or better / Radeon 300/Fury X series: Radeon R9 370 or better / Radeon 400 series: Radeon RX460 or better. Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "watch-dogs-legion": {
    "minimum": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel Core i5-4460 or AMD Ryzen 5 1400 290X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970, NVIDIA GeForce GTX 1650, or AMD Radeon R9 290X",
      "directX": "Version 11",
      "storage": "115 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel Core i7-4790 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060, NVIDIA GeForce GTX 1660 S, or AMD Radeon RX 480",
      "directX": "Version 11",
      "storage": "115 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tom-clancys-ghost-recon-wildlands": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400S @ 2.5 GHz or AMD FX-4320 @ 4 GHz or equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX660 / AMD R9 270X (2GB VRAM with Shader Model 5.0 or better)",
      "storage": "50 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i7- 3770@ 3.5 GHz or AMD FX-8350 @ 4 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX970/GTX 1060 or AMD R9 390/RX480 (4GB VRAM with Shader Model 5.0 or better)",
      "storage": "50 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "tom-clancys-ghost-recon-breakpoint": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 3 1200 @3.1 GHz, Intel Core i5 4460 @ 3.2 GHz, or better",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 280X or NVIDIA GeForce GTX 960 (4 GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "67 GB available space",
      "additionalNotes": "originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 5 1600 @3.2 GHz, Intel Core i7 6700K @4.0 GHz, or better",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 480 or NVIDIA GeForce GTX 1060 (6 GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "67 GB available space",
      "additionalNotes": "originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS"
    },
    "requirementsSource": "Steam"
  },
  "tom-clancys-rainbow-six-siege": {
    "minimum": {
      "os": "Windows 10, Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen 3 3100 / Intel i3-8100",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1650 4GB / AMD RX 5500XT 4GB / Intel ARC A380 6GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "For an up-to-date list of supported chipsets, please visit the FAQ for this game on our support website. Game contains BattleEye anti-cheat technology."
    },
    "recommended": {
      "os": "Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen5 3600 / Intel i5-10400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA RTX 2060 6GB / AMD RX 6600 8GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "For an up-to-date list of supported chipsets, please visit the FAQ for this game on our support website. Game contains BattleEye anti-cheat technology."
    },
    "requirementsSource": "Steam"
  },
  "tom-clancys-the-division": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400 | AMD FX-6100, or better",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 with 2 GB VRAM (current equivalent NVIDIA GeForce GTX 760) | AMD Radeon HD 7770 with 2 GB VRAM, or better - See supported List*",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Laptop models of these desktop cards may work as long as they are on-par in terms of performance with at least the minimum configuration. For an up-to-date list of supported hardware, please visit the FAQ for this game on our website: NVIDIA cards at time of release: GeForce GTX500 series: GeForce GTX560 (2 GB VRAM) or better • GeForce GTX600 series: GeForce GTX660 or better • GeForce GTX700 series: GeForce GTX760 or better • GeForce GTX900 Titan series: GeForce GTX960 or better • Supported AMD cards at time of release: Radeon HD7000 series: Radeon HD7770 (2 GB VRAM) or better • Radeon 200 series: Radeon R7 270 or better • Radeon 300/Fury X series: Radeon R7 370 or better."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i7-3770 | AMD FX-8350, or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 | AMD Radeon R9 290, or better - See supported List*",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Laptop models of these desktop cards may work as long as they are on-par in terms of performance with at least the minimum configuration. For an up-to-date list of supported hardware, please visit the FAQ for this game on our website: NVIDIA cards at time of release: GeForce GTX500 series: GeForce GTX560 (2 GB VRAM) or better • GeForce GTX600 series: GeForce GTX660 or better • GeForce GTX700 series: GeForce GTX760 or better • GeForce GTX900 Titan series: GeForce GTX960 or better • Supported AMD cards at time of release: Radeon HD7000 series: Radeon HD7770 (2 GB VRAM) or better • Radeon 200 series: Radeon R7 270 or better • Radeon 300/Fury X series: Radeon R7 370 or better."
    },
    "requirementsSource": "Steam"
  },
  "tom-clancys-the-division-2": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "AMD FX 6350, Intel Core i5-2500K, or better (SSE 4.2 and AVX support required)",
      "memory": "8 GB RAM",
      "graphics": "AMD R9 280X (3 GB), NVIDIA GeForce GTX 780 (3 GB with Shader Model 5.0+), or better",
      "directX": "Version 11",
      "storage": "77 GB available space"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "AMD Ryzen 5 1500x, Intel Core i7-4790, or better (SSE 4.2 and AVX support required)",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 480 (4 GB), NVIDIA GeForce GTX 970 (4 GB with Shader Model 6.0+), or better",
      "directX": "Version 12",
      "storage": "77 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "forza-horizon-4": {
    "minimum": {
      "os": "Windows 10 version 15063.0 or higher",
      "processor": "Intel i3-4170 @ 3.7Ghz OR Intel i5 750 @ 2.67Ghz",
      "memory": "8 GB RAM",
      "graphics": "NVidia 650TI OR AMD R7 250x",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 10 version 15063.0 or higher",
      "processor": "Intel i7-3820 @ 3.6Ghz",
      "memory": "12 GB RAM",
      "graphics": "NVidia GTX 970 OR NVidia GTX 1060 3GB OR AMD R9 290x OR AMD RX 470",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "forza-horizon-5": {
    "minimum": {
      "os": "Windows 10 version 15063.0 or higher",
      "processor": "Intel i5-4460 / AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVidia GTX 970 / AMD RX 470",
      "directX": "Version 12",
      "storage": "110 GB available space"
    },
    "recommended": {
      "os": "Windows 10 version 15063.0 or higher",
      "processor": "Intel i7-10700K / AMD Ryzen 7 3800XT",
      "memory": "16 GB RAM",
      "graphics": "NVidia RTX 3080 / AMD RX 6800 XT",
      "directX": "Version 12",
      "storage": "110 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "forza-motorsport": {
    "minimum": {
      "os": "Windows 10 version 19041 or higher",
      "processor": "Intel i5-8400 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVidia GTX 1060 or AMD RX 5500 XT or Intel A380",
      "storage": "130 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10 version 19041 or higher",
      "processor": "Intel i5-11600k or AMD Ryzen 5 5600X",
      "memory": "16 GB RAM",
      "graphics": "NVidia RTX 2080 TI or AMD RX 6800 XT or Intel A770",
      "storage": "130 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-heat": {
    "minimum": {
      "os": "Windows 10",
      "processor": "FX-6350 or Equivalent; Core i5-3570 or Equivalent",
      "memory": "8 GB RAM",
      "graphics": "AMD: Radeon 7970/Radeon R9 280x or Equivalent; NVIDIA: GeForce GTX 760 or Equivalent",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Ryzen 3 1300X or Equivalent; Core i7-4790 or Equivalent",
      "memory": "16 GB RAM",
      "graphics": "AMD: Radeon RX 480 or Equivalent; NVIDIA: GeForce GTX 1060 or Equivalent",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-unbound": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Ryzen 5 2600, Core i5-8600",
      "memory": "8 GB RAM",
      "graphics": "RX 570, GTX 1050 Ti",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Ryzen 5 3600, Core i7-8700",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX5700 (8GB), GeForce RTX 2070 (8GB)",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-payback": {
    "minimum": {
      "os": "64-bit Windows 7 or later",
      "processor": "Intel i3 6300 @ 3.8GHz or AMD FX 8150 @ 3.6GHz with 4 hardware threads",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon HD 7850 or equivalent DX11 compatible GPU with 2GB of memory",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10 or later",
      "processor": "Intel i5 4690K @ 3.5GHz or AMD FX 8350 @ 4.0GHz with 4 hardware threads",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 480 4GB, NVIDIA GeForce GTX 1060 6GB or equivalent DX11 compatible GPU with 4GB of memory",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-rivals": {
    "minimum": {
      "os": "Windows 7 (Service Pack 2) 32-Bit",
      "processor": "Intel 2.4 GHz Core 2 Duo or AMD 2.8 GHz Athlon X2",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon 3870 512 MB or higher performance; NVIDIA GeForce 8800 GT or higher performance; Intel HD 4000 Integrated 512 MB or higher performance",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (Service Pack 2)",
      "processor": "Intel Quad-Core CPU or AMD Six Core CPU",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon 7870 3GB or higher performance; NVIDIA GeForce GT660 3GB or higher performance",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-hot-pursuit-remastered": {
    "minimum": {
      "os": "WIndows 10, 64 Bit",
      "processor": "(AMD) Phenom II X4 965 or equivalent (Intel) Corei3-2120 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "(AMD) Radeon HD 5870 or equivalent (Nvidia) GeForce GT 640 or equivalent",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "WIndows 10, 64 Bit",
      "processor": "(AMD) FX-8350 or equivalent (Intel) Core i5-350K or equivalent",
      "memory": "8 GB RAM",
      "graphics": "(AMD) Radeon R9 270x or equivalent (Nvidia) GeForce GTX 660 or Equivalent",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-most-wanted": {
    "minimum": {
      "os": "Windows Vista (Service Pack 2 and all available windows updates) 32-bit",
      "processor": "2 GHz Dual Core (Core 2 Duo 2.4 GHZ or Althon X2 2.7 GHz)",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10.1 compatible with 512 MB RAM (ATI RADEON 3000, 4000, 5000 OR 6000 series, with ATI RADEON 3870 or higher performance)",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (Service Pack 1 and all available windows updates) 64-bit",
      "processor": "Quad-Core CPU",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 compatible with 1024 MB RAM (NVIDIA GEFORCE GTX 560 or ATI RADEON 6950)",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-crew-motorfest": {
    "minimum": {
      "os": "Windows 10 (64 bit only)",
      "processor": "Intel Core i5-4460, AMD Ryzen5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB or AMD Radeon RX 480 8GB",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit only)",
      "processor": "Intel Core i5-8400, AMD Ryzen7 2700X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 6GB or AMD Radeon RX 5700XT 8GB",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-crew-2": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400s @ 2.5 GHz or AMD FX-6100 @ 3.3 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD HD 7870 (2GB VRAM with Shader Model 5.0 or better)",
      "additionalNotes": "Game contains BattlEye anti-cheat technology and VMProtect anti-piracy technology."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-4690k @ 3.5 GHz or AMD Ryzen 5 1600 @ 3.2 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6GB) or GTX 970 (4GB) or AMD RX 470 (8GB) or better",
      "additionalNotes": "Game contains BattlEye anti-cheat technology and VMProtect anti-piracy technology."
    },
    "requirementsSource": "Steam"
  },
  "dirt-rally-2-0": {
    "minimum": {
      "os": "64bit versions of Windows 7, Windows 8, Windows 10",
      "processor": "AMD FX4300 or Intel Core i3 2130",
      "memory": "8 GB RAM",
      "graphics": "AMD HD7750 or NVIDIA GTX650Ti",
      "directX": "Version 11",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "64bit versions of Windows 7, Windows 8, Windows 10",
      "processor": "AMD Ryzen 5 2600X or Intel Core i5 8600K",
      "memory": "8 GB RAM",
      "graphics": "AMD RX Vega 56 or NVIDIA GTX 1070",
      "directX": "Version 11",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dirt-5": {
    "minimum": {
      "os": "64-Bit Windows 10 (18362)",
      "processor": "AMD FX 4300 / Intel Core i3 2130",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 480 (DirectX12 Graphics Card) / NVIDIA GTX 970",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "PC audio solution containing Dolby Atmos required for Dolby Atmos playback."
    },
    "recommended": {
      "os": "64-Bit Windows 10 (18362)",
      "processor": "AMD Ryzen 3600 / Intel Core i5 9600K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon 5700XT / NVIDIA GTX 1070 Ti",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "PC audio solution containing Dolby Atmos required for Dolby Atmos playback."
    },
    "requirementsSource": "Steam"
  },
  "assetto-corsa": {
    "minimum": {
      "os": "Windows 7 Sp1 - 8 - 8.1 - 10",
      "processor": "AMD Athlon X2 2.8 GHZ, Intel Core 2 Duo 2.4 GHZ",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10.1 (e.g. AMD Radeon HD 6450, Nvidia GeForce GT 460)",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 7 Sp1 - 8 - 8.1 - 10",
      "processor": "AMD Six-Core CPU, Intel Quad-Core CPU",
      "memory": "6 GB RAM",
      "graphics": "DirectX 11 (e.g. AMD Radeon 290x, Nvidia GeForce GTX 970)",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "assetto-corsa-competizione": {
    "minimum": {
      "os": "Windows 10 x64 20H2 (October 2020 Update)",
      "processor": "Intel Core i5-4460 or AMD FX-8120",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 750 4GB, Radeon RX 460 4GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64 - 21H2",
      "processor": "Intel Core i5-8600K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070 8 GB, Radeon RX 580 8GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "beamng-drive": {
    "minimum": {
      "os": "Windows 10 64 Bit",
      "processor": "AMD Ryzen 5 1600 / Intel Core i5 8400",
      "memory": "16 GB RAM",
      "graphics": "Minimum 6GB VRAM (AMD Radeon RX 570 / Nvidia GeForce GTX 1060)",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Installing game mods will increase required storage space. Gamepad recommended."
    },
    "recommended": {
      "os": "Windows 10 64 Bit",
      "processor": "AMD Ryzen 7 3700X / Intel Core i7 9700",
      "memory": "32 GB RAM",
      "graphics": "Minimum 8GB VRAM (AMD RX 6700 / Nvidia GeForce RTX 3060)",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Recommended spec based on 1080p resolution. Installing game mods will increase required storage space. Gamepad recommended."
    },
    "requirementsSource": "Steam"
  },
  "euro-truck-simulator-2": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6400 or AMD Ryzen 3 1200 or similar",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD Radeon RX 460 or Intel HD 630 (2GB VRAM)",
      "storage": "25 GB available space (Euro Truck Simulator 2 base game)"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-9600 or AMD Ryzen 5 3600 or similar",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 or AMD Radeon RX 590 (2GB VRAM)",
      "storage": "25 GB available space (Euro Truck Simulator 2 base game)"
    },
    "requirementsSource": "Steam"
  },
  "american-truck-simulator": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6400 or AMD Ryzen 3 1200 or similar",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD Radeon RX 460 or Intel HD 630 (2GB VRAM)",
      "storage": "25 GB available space",
      "additionalNotes": "Disk Space for American Truck Simulator base game"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-9600 or AMD Ryzen 5 3600 or similar",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 or AMD Radeon RX 590 (2GB VRAM)",
      "storage": "25 GB available space",
      "additionalNotes": "Disk Space for American Truck Simulator base game"
    },
    "requirementsSource": "Steam"
  },
  "counter-strike-2": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "4 hardware CPU threads - Intel Core i5 750 or higher",
      "memory": "8 GB RAM",
      "graphics": "DirectX 11-compatible video card with 1GB+ VRAM and Shader Model 5.0 support",
      "directX": "Version 11",
      "storage": "85 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "half-life-2": {
    "minimum": {
      "os": "Windows 7, Vista, XP",
      "processor": "1.7 Ghz",
      "memory": "512 MB RAM",
      "graphics": "DirectX 8.1 level Graphics Card",
      "directX": "Version 8.1",
      "storage": "6.5 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "half-life-alyx": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Core i5-7500 / Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "GTX 1060 / RX 580 - 6GB VRAM"
    },
    "requirementsSource": "Steam"
  },
  "left-4-dead-2": {
    "minimum": {
      "os": "Windows 7 32/64-bit / Vista 32/64 / XP",
      "processor": "Pentium 4 3.0GHz",
      "memory": "2 GB RAM",
      "graphics": "Video card with 128 MB, Shader model 2.0. ATI X800, NVidia 6600 or better",
      "directX": "Version 9.0c",
      "storage": "13 GB available space"
    },
    "recommended": {
      "os": "Windows 7 32/64-bit / Vista 32/64 / XP",
      "processor": "Intel core 2 duo 2.4GHz",
      "memory": "2 GB RAM",
      "graphics": "Video Card Shader model 3.0. NVidia 7600, ATI X1600 or better",
      "directX": "Version 9.0c",
      "storage": "13 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "portal-2": {
    "minimum": {
      "os": "Windows 7 / Vista / XP",
      "processor": "3.0 GHz P4, Dual Core 2.0 (or higher) / AMD64X2 (or higher)",
      "memory": "2 GB RAM",
      "graphics": "ATI Radeon X800 / NVIDIA GeForce 7600 with 128 MB+ VRAM and Pixel Shader 2.0b support",
      "directX": "Version 9.0c",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "dota-2": {
    "minimum": {
      "os": "Windows 7 or newer",
      "processor": "Dual core from Intel or AMD at 2.8 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce 8600/9600GT, ATI/AMD Radeon HD2600/3600",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "deadlock": {
    "minimum": {
      "os": "TBD",
      "processor": "TBD",
      "graphics": "TBD"
    },
    "requirementsSource": "Steam"
  },
  "team-fortress-2": {
    "minimum": {
      "os": "Windows 7 (32/64-bit)/Vista/XP",
      "processor": "1.7 GHz Processor or better",
      "memory": "512 MB RAM",
      "directX": "Version 8.1",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (32/64-bit)",
      "processor": "Pentium 4 processor (3.0GHz, or better)",
      "memory": "1 GB RAM",
      "directX": "Version 9.0c",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "garrys-mod": {
    "minimum": {
      "os": "Windows 10",
      "processor": "2 GHz Processor or better",
      "memory": "4 GB RAM",
      "graphics": "1GB dedicated VRAM or better",
      "directX": "Version 9.0c",
      "storage": "10 GB available space",
      "additionalNotes": "Mouse, Keyboard, Monitor"
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "2.5 GHz Processor or better",
      "memory": "8 GB RAM",
      "graphics": "4GB dedicated VRAM or better",
      "directX": "Version 9.0c",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "rust": {
    "minimum": {
      "os": "Windows 11 64bit",
      "processor": "AMD Ryzen 5 1400 or Intel Core i5-6600",
      "memory": "12 GB RAM",
      "graphics": "AMD Radeon RX 470, NVIDIA GeForce GTX 1060, Intel Arc A580",
      "directX": "Version 11",
      "storage": "45 GB available space",
      "additionalNotes": "SSD is highly recommended or expect longer than average load times."
    },
    "recommended": {
      "os": "Windows 11 64bit",
      "processor": "AMD Ryzen 7 3700X or Intel Core i7-6700K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6600XT, NVIDIA GeForce RTX 3060, Intel Arc B580",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "dayz": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4430 or AMD Ryzen 5 2600 Six-Core",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD R9 270X",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Internet connection"
    },
    "recommended": {
      "os": "Windows 10 / 11 64-bit",
      "processor": "Intel Core i5-6600K or AMD R5 1600X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD RX 580",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Internet connection"
    },
    "requirementsSource": "Steam"
  },
  "pubg-battlegrounds": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-4430 / AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 2GB / AMD Radeon R7 370 2GB",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-6600K / AMD Ryzen 5 1600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "apex-legends": {
    "minimum": {
      "os": "64-bit Windows 7",
      "processor": "AMD FX-4350 / Intel Core i3 6300",
      "memory": "6 GB RAM",
      "graphics": "AMD Radeon HD 7730 / NVIDIA GeForce GT 640",
      "directX": "Version 11",
      "storage": "56 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7 or higher",
      "processor": "AMD Ryzen 5 CPU / Intel Core i5 3570K",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 290 / NVIDIA GeForce GTX 970",
      "directX": "Version 11",
      "storage": "56 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "warframe": {
    "minimum": {
      "os": "Windows 7 64-Bit (32-bit not supported)",
      "processor": "Intel Core i7 860, Intel Core i5 750, or AMD FX-4100 (SSE 4.2 support required)",
      "memory": "4 GB RAM",
      "storage": "75 GB available HD space"
    },
    "requirementsSource": "Steam"
  },
  "destiny-2": {
    "minimum": {
      "os": "Windows 10 64-bit (latest Service Pack)",
      "processor": "Intel Core i3 3250 3.5 GHz or Intel Pentium G4560 3.5 GHz / AMD FX-4350 4.2 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 2GB or GTX 1050 2GB / AMD Radeon HD 7850 2GB",
      "storage": "105 GB available space",
      "additionalNotes": "Beginning on June 4, 2024, Destiny 2 is ending support for Windows 7, Windows 8, and Windows 8.1 operating systems."
    },
    "recommended": {
      "os": "Windows 10 64-bit (latest Service Pack)",
      "processor": "Processor Intel Core i5 2400 3.4 GHz or i5 7400 3.5 GHz / AMD Ryzen R5 1600X 3.6 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 4GB or GTX 1060 6GB / AMD R9 390 8GB Memory 8 GB RAM",
      "storage": "105 GB available space",
      "additionalNotes": "Beginning on June 4, 2024, Destiny 2 is ending support for Windows 7, Windows 8, and Windows 8.1 operating systems."
    },
    "requirementsSource": "Steam"
  },
  "helldivers-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790K or AMD Ryzen 5 1500X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 470",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-9700K or AMD Ryzen 7 3700X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 or AMD Radeon RX 6600XT",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "SSD Recommended."
    },
    "requirementsSource": "Official publisher"
  },
  "hunt-showdown-1896": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel CPU 7th Gen 7700 / AMD Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1650 Super or AMD Radeon RX 5500 XT, with a minimum of 4GB of VRAM",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "Best experienced with headphones and on a SSD drive"
    },
    "recommended": {
      "os": "Windows 11 64 bit",
      "processor": "Intel CPU 8th Gen 8700 / AMD Ryzen 5 2700",
      "memory": "12 GB RAM",
      "graphics": "RTX 2060 Super / AMD 6600 XT, with a minimum of 8GB of VRAM",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "Best experienced with headphones and on a SSD drive"
    },
    "requirementsSource": "Steam"
  },
  "escape-from-tarkov": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 5 3600 or similar",
      "memory": "16 GB RAM",
      "graphics": "GTX 1660 or similar",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i7-14700F or better",
      "memory": "64 GB RAM",
      "graphics": "RTX 4070 or better",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-finals": {
    "minimum": {
      "os": "Windows 10 or later 64-bit (latest update)",
      "processor": "Intel Core i5-6600K or AMD Ryzen R5 1600 processor",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 580",
      "directX": "Version 12"
    },
    "recommended": {
      "os": "Windows 10 or later 64-bit (latest update)",
      "processor": "Intel Core i5-9600K or AMD Ryzen 5 3600 processor",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 or AMD Radeon RX 5700 XT",
      "directX": "Version 12"
    },
    "requirementsSource": "Steam"
  },
  "overwatch-2": {
    "minimum": {
      "os": "Windows 10 64-bit (latest Service Pack)",
      "processor": "Intel Core i3 or AMD Phenom X3 8650",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 600 series, AMD Radeon HD 7000 series",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit (latest Service Pack)",
      "processor": "Intel Core i7 or AMD Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060/ GeForce GTX 1650 or AMD R9 380/AMD RX 6400 or Intel Arc A770",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-modern-warfare-iii": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "Intel Core i5-6600 or AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 / GTX 1650 or AMD Radeon RX 470",
      "directX": "Version 12",
      "additionalNotes": "SSD with 102 GB available space at launch"
    },
    "recommended": {
      "os": "Windows 10 64 Bit (latest update) or Windows 11 64 Bit (latest update)",
      "processor": "Intel Core i7-6700K or AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1080Ti / RTX 3060 or AMD Radeon RX 6600XT or Intel Arc A770",
      "directX": "Version 12",
      "additionalNotes": "SSD with 102 GB available space at launch"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops-6": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "AMD Ryzen 5 1400 or Intel Core i5-6600",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 470, NVIDIA GeForce GTX 960 or Intel Arc A580",
      "directX": "Version 12",
      "additionalNotes": "SSD with 128 GB available space at launch"
    },
    "recommended": {
      "os": "Windows 10 64 Bit (latest update) or Windows 11 64 Bit (latest update)",
      "processor": "AMD Ryzen 5 1600X or Intel Core i7-6700K",
      "memory": "12 GB RAM",
      "graphics": "AMD Radeon RX 6600XT or NVIDIA GeForce GTX 1080Ti / RTX 3060",
      "directX": "Version 12",
      "additionalNotes": "SSD with 128 GB available space at launch"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops-7": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "AMD Ryzen 5 1400 or Intel Core i5-6600",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 470, NVIDIA GeForce GTX 970 / 1060 or Intel Arc A580",
      "directX": "Version 12",
      "additionalNotes": "SSD with 161 GB available space at launch"
    },
    "recommended": {
      "os": "Windows 11 64 Bit (latest update)",
      "processor": "AMD Ryzen 5 1600X or Intel Core i7-6700K",
      "memory": "12 GB RAM",
      "graphics": "AMD Radeon RX 6600XT, NVIDIA GeForce RTX 3060 or Intel Arc B580",
      "directX": "Version 12",
      "additionalNotes": "SSD with 161 GB available space at launch"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-warzone": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "Intel Core i3-6100 / Core i5-2500K or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 470 - DirectX 12.0 compatible system",
      "directX": "Version 12",
      "storage": "125 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 Bit (latest update) or Windows 11 64 Bit (latest update)",
      "processor": "Intel Core i5-6600K / Core i7-4770 or AMD Ryzen 5 1400",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580 - DirectX 12.0 compatible system",
      "directX": "Version 12",
      "storage": "125 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-modern-warfare-ii": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "Intel Core i3-6100 / Core i5-2500K or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 470 - DirectX 12.0 compatible system",
      "directX": "Version 12",
      "storage": "125 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 Bit (latest update) or Windows 11 64 Bit (latest update)",
      "processor": "Intel Core i5-6600K / Core i7-4770 or AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580 - DirectX 12.0 compatible system or Intel Arc A770",
      "directX": "Version 12",
      "storage": "125 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-vanguard": {
    "minimum": {
      "os": "Windows 10 64 Bit (latest update)",
      "processor": "Intel Core i3-4340 or AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 470",
      "directX": "Version 12",
      "storage": "36 GB available space"
    },
    "recommended": {
      "os": "Window 10 64 Bit (latest update) or Windows 11 64 Bit (latest update)",
      "processor": "Intel Core i5-2500k or AMD Ryzen 5 1600X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "177 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops-cold-war": {
    "minimum": {
      "os": "Windows 10 64-bit (v.1803 or higher)",
      "processor": "Intel Core i3-4340 or AMD FX-6300*",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 / NVIDIA GeForce GTX 1650 or AMD Radeon HD 7950",
      "directX": "Version 12",
      "storage": "175 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit (latest update)",
      "processor": "Intel Core i5-2500K or AMD Ryzen R5 1600X Processor",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 / NVIDIA GeForce GTX 1660 Super or AMD Radeon R9 390 / AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "175 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-modern-warfare": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i3-4340 or AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 / NVIDIA GeForce GTX 1650 or AMD Radeon HD 7950",
      "directX": "Version 12",
      "storage": "175 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit latest update",
      "processor": "Intel Core i5-2500K or AMD Ryzen R5 1600X Processor",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 / NVIDIA GeForce GTX 1660 or AMD Radeon R9 390 / AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "175 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-1": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Processor (AMD): AMD FX-6350 Processor (Intel): Intel Core i5 6600K",
      "memory": "8 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon HD 7850 2GB Graphics card (NVIDIA): NVIDIA GeForce GTX 660 2GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10 or later",
      "processor": "Processor (AMD): AMD FX 8350 Wraith Processor (Intel): Intel Core i7 4790 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon RX 480 4GB Graphics card (NVIDIA): NVIDIA GeForce GTX 1060 3GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-v": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "AMD FX-8350/ Core i5 6600K",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 / NVIDIA GeForce GTX 660 2GB or AMD Radeon RX 560 / HD 7850 2GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10 or later",
      "processor": "AMD Ryzen 3 1300X/Intel Core i7 4790",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB/AMD Radeon RX 580 8GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-2042": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "AMD Ryzen 5 1600, Core i5 6600K",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560,Nvidia GeForce GTX 1050 Ti",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "AMD Ryzen 7 2700X, Intel Core i7 4790",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6600 XT, Nvidia GeForce RTX 3060",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-4": {
    "minimum": {
      "os": "Windows 8 32-bit",
      "processor": "Processor (AMD): Athlon X2 2.8 GHz Processor (Intel): Core 2 Duo 2.4 GHz",
      "memory": "4 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon HD 3870 Graphics card (NVIDIA): Nvidia GeForce 8800 GT",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 8 64-bit",
      "processor": "Processor (AMD): Six-core CPU Processor (Intel): Quad-core CPU",
      "memory": "8 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon HD 7870 Graphics card (Nvidia): NVIDIA GeForce GTX 660",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-3": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "2 GHz Dual Core (Core 2 Duo 2.4 GHz or Althon X2 2.7 GHz)",
      "memory": "2 GB RAM",
      "graphics": "Graphics card (AMD): DirectX 10.1 compatible with 512 MB RAM (ATI Radeon 3000, 4000, 5000 or 6000 series, with ATI Radeon 3870 or higher performance) Graphics card (NVIDIA): DirectX 10.0 compatible with 512 MB RAM (NVIDIA GeForce 8, 9, 200, 300, 400 or 500 series with NVIDIA GeForce 8800 GT or higher performance)",
      "directX": "Version 10",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit",
      "processor": "Quad-core CPU",
      "memory": "4 GB RAM",
      "graphics": "Graphics Card: DirectX 11 compatible with 1024 MB RAM (NVIDIA GeForce GTX 560 or ATI Radeon 6950)",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-6": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400, AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2060, AMD Radeon RX 5600 XT 6GB, Intel Arc A380",
      "directX": "Version 12",
      "storage": "55 GB available space",
      "additionalNotes": "TPM 2.0 Enabled UEFI SECURE BOOT Enabled HVCI Capable VBS Capable"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i7-10700, AMD Ryzen 7 3700X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 3060Ti, AMD Radeon RX 6700-XT, Intel Arc B580",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "TPM 2.0 Enabled UEFI SECURE BOOT Enabled HVCI Capable VBS Capable"
    },
    "requirementsSource": "Steam"
  },
  "titanfall-2": {
    "minimum": {
      "os": "Win 7/8/8.1/10 64bit",
      "processor": "Intel Core i3-6300t or equivalent [4 or more hardware threads]",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce GTX 660 2GB or AMD Radeon HD 7850 2GB",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Win 7/8/8.1/10 64bit",
      "processor": "Intel Core i5-6600 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA Geforce GTX 1060 6GB or AMD Radeon RX 480 8GB",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-battlefront-ii": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Processor (AMD): AMD FX 6350 Processor (Intel): Intel Core i5 6600K",
      "memory": "8 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon HD 7850 2GB Graphics card (NVIDIA): NVIDIA GeForce GTX 660 2GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10 or later",
      "processor": "Processor (AMD): AMD FX 8350 Wraith Processor (Intel): Intel Core i7 6700 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Graphics card (AMD): AMD Radeon RX 480 4GB Graphics card (NVIDIA): NVIDIA GeForce GTX 1060 3GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-battlefront": {
    "minimum": {
      "os": "64-bit Windows 7, Windows 8.1 and Windows 10",
      "processor": "Intel i3 6300T or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Graphics card (NVIDIA): nVidia GeForce GTX 660 2GB Graphics card (AMD): AMD Radeon HD 7850 2GB",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "OS: 64-bit Windows 10 or later",
      "processor": "Processor (Intel): Intel i5 6600 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Graphics card (NVIDIA): nVidia GeForce GTX 970 4GB Graphics card (AMD): AMD Radeon R9 290 4GB",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "terraria": {
    "minimum": {
      "os": "Windows Xp, Vista, 7, 8/8.1, 10",
      "processor": "2.0 Ghz",
      "memory": "2.5 GB RAM",
      "graphics": "128mb Video Memory, capable of Shader Model 2.0+",
      "directX": "Version 9.0c",
      "storage": "200 MB available space"
    },
    "recommended": {
      "os": "Windows 7, 8/8.1, 10",
      "processor": "Dual Core 3.0 Ghz",
      "memory": "4 GB RAM",
      "graphics": "256mb Video Memory, capable of Shader Model 2.0+",
      "directX": "Version 9.0c+",
      "storage": "200 MB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "valheim": {
    "minimum": {
      "os": "Windows 10 or later",
      "processor": "2.6 GHz Quad Core or similar",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 950 or Radeon HD 7970",
      "directX": "Version 11",
      "storage": "1 GB available space",
      "additionalNotes": "The following languages have been partially translated by the community: Svenska, Italiano, Romanian, български, македонски, Suomi, Dansk, íslenska, Lietuvių kalba, čeština, Magyar nyelv, Português europeu, 한국어 (불완전한), Norsk, ภาษาไทย, ქართული ენა, Abenaki, Slovenčina"
    },
    "recommended": {
      "os": "Windows 10 or later",
      "processor": "i5 3GHz or Ryzen 5 3GHz",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1060 or Radeon RX 580",
      "directX": "Version 11",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "palworld": {
    "minimum": {
      "os": "Windows 10 or later (64-Bit)",
      "processor": "i5-3570K 3.4 GHz 4 Core",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1050 (2GB)",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "Windows 10 or later (64-Bit)",
      "processor": "i9-9900K 3.6 GHz 8 Core",
      "memory": "32 GB RAM",
      "graphics": "GeForce RTX 2070",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Official publisher"
  },
  "ark-survival-evolved": {
    "minimum": {
      "os": "Windows 7/8.1/10 (64-bit versions)",
      "processor": "Intel Core i5-2400/AMD FX-8320 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 670 2GB/AMD Radeon HD 7870 2GB or better",
      "directX": "Version 10",
      "storage": "60 GB available space",
      "additionalNotes": "Requires broadband internet connection for multiplayer"
    },
    "requirementsSource": "Steam"
  },
  "ark-survival-ascended": {
    "minimum": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 2600X, Intel Core i7-6800K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5600 XT, NVIDIA GeForce 1080",
      "directX": "Version 12",
      "storage": "180 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 3600X, Intel i5-10600K",
      "memory": "32 GB RAM",
      "graphics": "AMD Radeon RX 6800, NVIDIA GeForce RTX 3080",
      "directX": "Version 12",
      "storage": "180 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "subnautica": {
    "minimum": {
      "os": "Windows Vista SP2 or later, 64-bit",
      "processor": "Intel Haswell 2 cores / 4 threads @ 2.5Ghz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "Intel HD 4600 or equivalent",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows Vista SP2 or later, 64-bit",
      "processor": "Intel Haswell 4 cores / 4 threads @ 3.2Ghz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 550 Ti or equivalent, 2GB VRAM",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "subnautica-below-zero": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i3 4XXX series / AMD Ryzen 3 2.6ghz+",
      "memory": "8 GB RAM",
      "graphics": "Intel HD 530 or better",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 4XXX series/ AMD Ryzen 5 @ 3Ghz +",
      "memory": "8 GB RAM",
      "graphics": "Nvidia 1050 Ti / AMD Radeon 570, 4GB VRAM",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "raft": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "Intel Core i5 2.6GHz or similar",
      "memory": "6 GB RAM",
      "graphics": "GeForce GTX 700 series or similar",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "64-bit operating system is required"
    },
    "recommended": {
      "os": "Windows 7 or later",
      "processor": "Intel Core i5-6600 3.3GHz or similar",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 series or similar",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "64-bit operating system is required"
    },
    "requirementsSource": "Steam"
  },
  "sons-of-the-forest": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "INTEL CORE I5-8400 or AMD RYZEN 3 3300X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB or AMD Radeon RX 570 4GB",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "SSD (Preferred)"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "INTEL CORE I7-8700K or AMD RYZEN 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce 1080Ti or AMD Radeon RX 5700 XT",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "SSD (Preferred)"
    },
    "requirementsSource": "Steam"
  },
  "the-forest": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Dual-Core 2.4 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce 8800GT",
      "directX": "Version 9.0",
      "storage": "5 GB available space",
      "additionalNotes": "32bit windows users need to ensure they have at least 4gb of ram usable on their system."
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Quad Core Processor",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560",
      "directX": "Version 9.0",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "7-days-to-die": {
    "minimum": {
      "os": "Windows 10 or higher (64-bit)",
      "processor": "2.8 Ghz Quad Core CPU",
      "memory": "8 GB RAM",
      "graphics": "2 GB Dedicated Memory",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Running a Dedicated Server and Client on the same computer will double ram requirements. Also future releases may require more hard drive space."
    },
    "recommended": {
      "os": "Windows 10 or higher (64-bit)",
      "processor": "3.2 Ghz Quad Core CPU or faster",
      "memory": "12 GB RAM",
      "graphics": "4 GB Dedicated Memory",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Running a Dedicated Server and Client on the same computer will double ram requirements. Also future releases may require more hard drive space."
    },
    "requirementsSource": "Steam"
  },
  "project-zomboid": {
    "minimum": {
      "os": "Windows 10 / 11 - 64 Bit",
      "processor": "Intel 2.77GHz Quad-core",
      "memory": "8Gb Ram",
      "storage": "10Gb",
      "graphics": "Dedicated graphics card with 4 GB of VRAM minimum, OpenGL 2.1 and GLSL 1.2 support (generally 2012 or newer)"
    },
    "requirementsSource": "Steam"
  },
  "dont-starve-together": {
    "minimum": {
      "os": "Windows Vista/Windows 7/Windows 8",
      "processor": "1.7+ GHz or better",
      "memory": "1 GB RAM",
      "graphics": "Radeon HD5450 or better; 256 MB or higher",
      "directX": "Version 9.0c",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "enshrouded": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-6400 (2.7 GHz 4 Core) / AMD Ryzen 5 1500X (3.5 GHz 4 Core) or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (req. 6GB VRAM) / AMD Radeon RX 580 (req. 6GB VRAM) / Intel ARC A380",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel i7-8700 (3.7 GHz 6 Core) / AMD Ryzen 7 2700X (3.7 GHz 8 Core) or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2070 Super (req. 6GB VRAM) / AMD Radeon RX 6700 XT (req. 6GB VRAM) / Intel ARC A770",
      "storage": "60 GB available space",
      "additionalNotes": "SSD recommended."
    },
    "requirementsSource": "Steam"
  },
  "v-rising": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5-6600, 3.3 GHz or AMD Ryzen 5 1500X, 3.5 GHz",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti (Maxwell or newer), 2 GB or AMD Radeon R7 360, 2 GB",
      "directX": "Version 11",
      "storage": "19 GB available space",
      "additionalNotes": "Minimum System Requirements might change in the future"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5-11600K, 3.9 GHz or AMD Ryzen 5 5600X, 3.7 GHz",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070, 8 GB or AMD Radeon RX 590, 8 GB",
      "directX": "Version 11",
      "storage": "19 GB available space",
      "additionalNotes": "Recommended System Requirements might change in the future"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-2": {
    "minimum": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i5-4460 or AMD FX-6300 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 460",
      "directX": "Version 12",
      "storage": "26 GB available space",
      "additionalNotes": "This game is expected to run at 1080p/30 FPS. If you have don't have enough graphics memory to run the game at your selected texture quality, you must go to Options > Graphics and lower the texture quality or shadow quality, or decrease the resolution. An internet connection is required for product activation. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "recommended": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i7-3770 or AMD FX-9590 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480 with 3GB VRAM",
      "directX": "Version 12",
      "storage": "26 GB available space",
      "additionalNotes": "This game is expected to run at 1080p/60 FPS. An internet connection is required for product activation. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-3": {
    "minimum": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i5-4460 or AMD FX-6300 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 460",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "Anticipated performance at these specifications is 1080p/30FPS for Resident Evil 3 and 720p/30FPS for Resident Evil Resistance. If you don't have enough graphics memory to run the game at your selected texture quality, you must go to Options > Graphics and lower the texture quality or shadow quality, or decrease the resolution. An internet connection is required for product activation. In addition, an internet connection is required at all times when playing Resident Evil Resistance. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "recommended": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i7-3770 or AMD FX-9590 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480 with 3GB VRAM",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "Anticipated performance at these specifications is 1080p/60FPS. An internet connection is required for product activation. In addition, an internet connection is required at all times when playing Resident Evil Resistance. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-4": {
    "minimum": {
      "os": "Windows 10 (64 bit)",
      "processor": "AMD Ryzen 3 1200 / Intel Core i5-7500",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560 (4GB) / NVIDIA GeForce GTX 1050 Ti (4GB)",
      "directX": "Version 12",
      "storage": "67 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit) / Windows 11 (64 bit)",
      "processor": "AMD Ryzen 5 3600 / Intel Core i7 8700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 / NVIDIA GeForce GTX 1070",
      "directX": "Version 12",
      "storage": "67 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "resident-evil-5": {
    "minimum": {
      "processor": "Intel Core 2 Quad 2.4GHz or better, AMD Phenom II x4 3.4GHZ or better",
      "memory": "4GB or better",
      "graphics": "512 MB VRAM, NVIDIA GeForce 9800 series or better, ATI Radeon HD 7770 or better",
      "directX": "DirectX 9.0c / Shader 3.0 or better",
      "storage": "15 GB free hard drive space"
    },
    "recommended": {
      "processor": "Intel Core i5-3570 or better, AMD Phenom II x4 3.4GHZ or better",
      "memory": "4GB or better",
      "graphics": "512 MB VRAM, NVIDIA(R) GeForce GTX 650 or better, ATI Radeon HD 7770 or better",
      "directX": "DirectX 9.0c / Shader 3.0 or better",
      "storage": "15 GB free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-6": {
    "minimum": {
      "os": "Windows10",
      "processor": "Intel CoreTM2 Duo 2.4 Ghz or better, AMD AthlonTM X2 2.8 Ghz or better",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8800GTS or better",
      "directX": "9.0c",
      "storage": "16 GB HD space"
    },
    "recommended": {
      "os": "Windows10",
      "processor": "Intel CoreTM2 Quad 2.7 Ghz or better, AMD PhenomTM II X4 3 Ghz or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 or better",
      "directX": "9.0c",
      "storage": "16 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-7": {
    "minimum": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i5-4460, 2.70GHz or AMD FX-6300 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 460",
      "directX": "Version 12",
      "storage": "24 GB available space",
      "additionalNotes": "Hardware specification target 1080P/30FPS. May require reduction in Texture Quality settings or turning Texture streaming to OFF due to high VRAM requirements. *Internet connection required for game activation."
    },
    "recommended": {
      "os": "WINDOWS 10 (64-BIT Required) / Windows 11 (64-BIT Required)",
      "processor": "Intel Core i7 3770 3.4GHz or AMD equivalent or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 with 3GB VRAM",
      "directX": "Version 12",
      "storage": "24 GB available space",
      "additionalNotes": "Hardware specification target 1080P/60FPS. *Internet connection required for game activation."
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-village": {
    "minimum": {
      "os": "Windows 10 (64 bit)",
      "processor": "AMD Ryzen 3 1200 ／ Intel Core i5-7500",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560 with 4GB VRAM ／ NVIDIA GeForce GTX 1050 Ti with 4GB VRAM",
      "directX": "Version 12",
      "additionalNotes": "Estimated performance (when set to Prioritize Performance): 1080p/60fps. ・Framerate might drop in graphics-intensive scenes. ・AMD Radeon RX 6700 XT or NVIDIA GeForce RTX 2060 required to support ray tracing."
    },
    "recommended": {
      "os": "Windows 10 (64 bit)/Windows 11 (64 bit)",
      "processor": "AMD Ryzen 5 3600 ／ Intel Core i7 8700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 ／ NVIDIA GeForce GTX 1070",
      "directX": "Version 12",
      "additionalNotes": "Estimated performance: 1080p/60fps ・Framerate might drop in graphics-intensive scenes. ・AMD Radeon RX 6700 XT or NVIDIA GeForce RTX 2070 required to support ray tracing."
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-revelations": {
    "minimum": {
      "os": "Windows10",
      "processor": "Intel Core 2 Duo 2.4Ghz or better, AMD Athlon X2 2.8 Ghz or better",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8800GTS or better, ATI Radeon HD3850 or better",
      "directX": "9.0c",
      "storage": "8 GB HD space"
    },
    "recommended": {
      "os": "Windows10",
      "processor": "Intel Core 2 Quad 2.7 Ghz or better, AMD Phenom II X4 3 Ghz or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 or better, ATI Radeon HD6950 or better",
      "directX": "9.0c",
      "storage": "8 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-revelations-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core 2 Duo E6700, AMD Athlon X2 2.8 GHz",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8800 GTS, AMD Radeon HD 3850",
      "directX": "Version 9.0c",
      "storage": "23 GB available space",
      "additionalNotes": "Input: Mouse / Keyboard (Recommended: Xbox 360 Controller for Windows)"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core 2 Quad 2.7 GHz, AMD Phenom II X4 3.0 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560, AMD Radeon HD 6950",
      "directX": "Version 9.0c",
      "storage": "23 GB available space",
      "additionalNotes": "Input: Mouse / Keyboard (Recommended: Xbox 360 Controller for Windows)"
    },
    "requirementsSource": "Steam"
  },
  "silent-hill-2": {
    "minimum": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i7-6700K | AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 Ti or AMD Radeon RX 5700 or Intel Arc A750",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "Playing on minimum requirements should enable to play on Low/Medium quality settings in FullHD (1080p) in stable 30 FPS. SSD is recommended."
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i7-8700K | AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce 2080RTX or AMD Radeon 6800XT",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "Playing on recommended requirements should enable to play on Medium quality settings in 60 FPS or High quality settings in 30 FPS, in FullHD (or 4k using DLSS or similar technology). SSD is recommended."
    },
    "requirementsSource": "Steam"
  },
  "alien-isolation": {
    "minimum": {
      "os": "Windows 7 (32bit)",
      "processor": "3.16Ghz Intel Core 2 Duo E8500",
      "memory": "4 GB RAM",
      "graphics": "1GB (AMD Radeon HD 5550 or Nvidia GeForce GT 430)",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 7 (64bit)",
      "processor": "AMD: Phenom II X4 955 - 4 Core, 3.2 GHz or Intel: Core 2 Quad Q9650 - 4 Core, 3.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "2GB (AMD GPU: AMD Radeon R9 200 Series or Nvidia GPU: Nvidia GeForce GTX660)",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "amnesia-the-dark-descent": {
    "minimum": {
      "os": "Windows XP/Vista/7",
      "processor": "2.0Ghz - Low budget CPUs such as Celeron or Duron needs to be at about twice the CPU speed",
      "memory": "2 GB",
      "storage": "3GB",
      "graphics": "Radeon X1000/GF 6 - Integrated graphics and very low budget cards might not work."
    },
    "requirementsSource": "Steam"
  },
  "amnesia-rebirth": {
    "minimum": {
      "os": "Windows 7 / 8 / 10, 64-bits",
      "processor": "Core i3 / AMD FX 2.4Ghz",
      "memory": "4 GB RAM",
      "graphics": "OpenGL 4.0, Nvidia GTX 460 / AMD Radeon HD 5750 / Intel HD 630",
      "storage": "35 GB available space"
    },
    "recommended": {
      "os": "Windows 7 / 8 / 10, 64-bits",
      "processor": "Core i5 / Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "OpenGL 4.3, Nvidia GTX 680 / AMD Radeon RX 580 / Intel Xe-HPG",
      "storage": "35 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "outlast": {
    "minimum": {
      "os": "Windows XP / Vista / 7 / 8 - 64 bits *",
      "processor": "2.2 GHz Dual Core CPU",
      "memory": "2 GB RAM",
      "graphics": "512 MB NVIDIA GeForce 9800GTX / ATI Radeon HD 3xxx series",
      "directX": "Version 9.0c",
      "storage": "5 GB available space",
      "additionalNotes": "32 bits systems are not officially supported, but should work if configured to provide 3Gb of user-mode address space. See or"
    },
    "recommended": {
      "os": "Windows Vista / 7 / 8 - 64 bits",
      "processor": "2.8 GHz Quad Core CPU",
      "memory": "3 GB RAM",
      "graphics": "1GB NVIDIA GTX 460 / ATI Radeon HD 6850 or better",
      "directX": "Version 9.0c",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "outlast-2": {
    "minimum": {
      "os": "Windows Vista / 7 / 8 / 10, 64-bits",
      "processor": "Intel Core i3-530",
      "memory": "4 GB RAM",
      "graphics": "1GB VRAM, NVIDIA Geforce GTX 260 / ATI Radeon HD 4870",
      "directX": "Version 10",
      "storage": "30 GB available space",
      "additionalNotes": "Targetting 720p @ 30 fps"
    },
    "recommended": {
      "os": "Windows Vista / 7 / 8 / 10, 64-bits",
      "processor": "Intel Core i5",
      "memory": "8 GB RAM",
      "graphics": "1.5GB VRAM, NVIDIA Geforce GTX 660 / ATI Radeon HD 7850",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Targetting 1080p @ 60 fps"
    },
    "requirementsSource": "Steam"
  },
  "dead-by-daylight": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i3-4170 or AMD FX-8120",
      "memory": "8 GB RAM",
      "graphics": "DX11 Compatible GeForce GTX 460 1GB or AMD HD 6850 1GB",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i3-4170 or AMD FX-8300 or higher",
      "memory": "8 GB RAM",
      "graphics": "DX11 Compatible GeForce GTX 760 or AMD HD 8800 with 4GB VRAM",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "phasmophobia": {
    "minimum": {
      "os": "Windows 10 64Bit",
      "processor": "Intel Core i5-4590 / AMD Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 / AMD Radeon R9 390",
      "directX": "Version 11",
      "storage": "21 GB available space",
      "additionalNotes": "Minimum Specs are for VR, lower specs may work for Non-VR."
    },
    "recommended": {
      "os": "Windows 10 64Bit",
      "processor": "Intel Core i5-10600 / AMD Ryzen 5 3600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA RTX 2060 / AMD Radeon RX 5700",
      "directX": "Version 11",
      "storage": "21 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-outlast-trials": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-3770 or AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti, 2 GB or Radeon R7 360, 2 GB or Intel Arc A310, 4GB",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Low 720p @ 30 FPS, DX11, Ray Tracing OFF"
    },
    "recommended": {
      "os": "WIndows 10",
      "processor": "Intel Core i7-6700K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660, 6 GB or AMD Radeon RX Vega 56, 8 GB or Intel Arc A580, 8GB",
      "directX": "Version 12",
      "storage": "40 GB available space",
      "additionalNotes": "High 1080p @ 60 FPS, DX12, Ray Tracing OFF"
    },
    "requirementsSource": "Steam"
  },
  "little-nightmares": {
    "minimum": {
      "os": "Windows 7, 64-bit",
      "processor": "Intel CPU Core i3",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTX 460",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "SSE4.2 required"
    },
    "recommended": {
      "os": "Windows 7, 64-bit",
      "processor": "Intel CPU Core i7",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 660",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "SSE4.2 required"
    },
    "requirementsSource": "Steam"
  },
  "little-nightmares-ii": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300 | AMD FX-4350",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 570, 1 GB | AMD Radeon HD 7850, 2 GB",
      "directX": "Version 11",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-3770 | AMD FX-8350",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 760, 2 GB | AMD Radeon HD 7870, 2 GB",
      "directX": "Version 11",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "soma": {
    "minimum": {
      "os": "64-bit Windows Vista",
      "processor": "Core i3 / AMD A6 2.4Ghz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 260 / AMD Radeon HD 5750. OpenGL 3.3",
      "storage": "25 GB available space",
      "additionalNotes": "Integrated Intel graphics are not supported. They should work (Intel HD 4000-series or better), but with issues."
    },
    "recommended": {
      "os": "64-bit Windows 7",
      "processor": "Core i5 / AMD FX 2.4Ghz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 480 / AMD Radeon HD 5970. OpenGL 3.3",
      "storage": "25 GB available space",
      "additionalNotes": "Integrated Intel graphics are not supported. They should work (Intel HD 4000-series or better), but with issues."
    },
    "requirementsSource": "Steam"
  },
  "until-dawn": {
    "minimum": {
      "os": "Windows 10, 11",
      "processor": "Intel Core i7 4790K / AMD Ryzen 5 1500x (or similar processor with AVX support)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 / Radeon RX 470 (or equivalent card with minimum 6GB VRAM)",
      "directX": "Version 12",
      "storage": "70 GB available space",
      "additionalNotes": "Storage 70 GB on SSD"
    },
    "recommended": {
      "os": "Windows 10, 11",
      "processor": "Intel Core i5 8600 / AMD Ryzen 7 2700X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 / AMD Radeon RX 6600XT",
      "directX": "Version 12",
      "storage": "70 GB available space",
      "additionalNotes": "Storage 70 GB on SSD"
    },
    "requirementsSource": "Steam"
  },
  "the-mortuary-assistant": {
    "minimum": {
      "os": "Windows 7 or higher",
      "processor": "2 GHz or higher",
      "memory": "4 GB RAM",
      "graphics": "geforce 960 or higher",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "god-of-war": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5-2500k (4 core 3.3 GHz) / AMD Ryzen 3 1200 (4 core 3.1 GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 960 (4 GB) / AMD R9 290X (4 GB)",
      "directX": "Version 11",
      "storage": "70 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5-6600k (4 core 3.5 GHz) / AMD Ryzen 5 2400 G (4 core 3.6 GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1060 (6 GB) / AMD RX 570 (4 GB)",
      "directX": "Version 11",
      "storage": "70 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "god-of-war-ragnarok": {
    "minimum": {
      "os": "Windows 10 20H1",
      "processor": "Intel i5-4670k or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1060 (6GB) or AMD RX 5500 XT (8GB) or Intel Arc A750",
      "directX": "Version 12",
      "storage": "190 GB available space"
    },
    "recommended": {
      "os": "Windows 10 20H1",
      "processor": "Intel i5-8600 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2060 Super or AMD RX 5700 or Intel Arc A770",
      "directX": "Version 12",
      "storage": "190 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "marvels-spider-man-remastered": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i3-4160, 3.6 GHz or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 950 or AMD Radeon RX 470",
      "directX": "Version 12",
      "storage": "75 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4670, 3.4 Ghz or AMD Ryzen5 1600, 3.2 Ghz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB",
      "directX": "Version 12",
      "storage": "75 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "marvels-spider-man-miles-morales": {
    "minimum": {
      "os": "Windows 10 64-bit 1909",
      "processor": "Intel Core i3-4160, 3.6 GHz or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 950 or AMD Radeon RX 470",
      "directX": "Version 12",
      "storage": "75 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit 1909",
      "processor": "Intel Core i5-4670, 3.4 Ghz or AMD Ryzen 5 1600, 3.2 Ghz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "75 GB SSD space Recommended"
    },
    "requirementsSource": "Steam"
  },
  "marvels-spider-man-2": {
    "minimum": {
      "os": "Windows 10/11 (version 1909 or higher)",
      "processor": "Intel Core i3-8100 or AMD Ryzen 3 3100",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650 or AMD Radeon RX 5500 XT",
      "storage": "140 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10/11 (version 1909 or higher)",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 or AMD Radeon RX 5700",
      "storage": "140 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "horizon-zero-dawn-complete-edition": {
    "minimum": {
      "os": "Windows 10 64-bits",
      "processor": "Intel Core i5-2500K@3.3GHz or AMD FX 6300@3.5GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 780 (3 GB) or AMD Radeon R9 290 (4GB)",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bits",
      "processor": "Intel Core i7-4770K@3.5GHz or Ryzen 5 1500X@3.5GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 (6 GB) or AMD Radeon RX 580 (8GB)",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "horizon-forbidden-west-complete-edition": {
    "minimum": {
      "os": "Windows 10 64-bit (version 1909 or higher)",
      "processor": "Intel Core i3-8100 or AMD Ryzen 3 1300X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650 4GB or AMD Radeon RX 5500XT 4GB",
      "storage": "150 GB available space",
      "additionalNotes": "150GB SSD Space"
    },
    "recommended": {
      "os": "Windows 10 64-bit (version 1909 or higher)",
      "processor": "Intel Core i5-8600 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 or AMD Radeon RX 5700",
      "storage": "150 GB available space",
      "additionalNotes": "150GB SSD Space"
    },
    "requirementsSource": "Steam"
  },
  "days-gone": {
    "minimum": {
      "os": "Windows 10 64-bits",
      "processor": "Intel Core i5-2500K@3.3GHz or AMD FX 6300@3.5GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 780 (3 GB) or AMD Radeon R9 290 (4 GB)",
      "directX": "Version 11",
      "storage": "70 GB available space",
      "additionalNotes": "Though not required, SSD for storage and 16 GB of memory is recommended"
    },
    "recommended": {
      "os": "Windows 10 64-bits",
      "processor": "Intel Core i7-4770K@3.5GHz or Ryzen 5 1500X@3.5GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 (6 GB) or AMD Radeon RX 580 (8 GB)",
      "directX": "Version 11",
      "storage": "70 GB available space",
      "additionalNotes": "Though not required, SSD for storage is recommended"
    },
    "requirementsSource": "Steam"
  },
  "death-stranding": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 4 GB or AMD Radeon RX 560 4 GB",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "AVX instruction set required"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-3770 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 6 GB or AMD Radeon RX 590",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "AVX instruction set required"
    },
    "requirementsSource": "Steam"
  },
  "death-stranding-2-on-the-beach": {
    "minimum": {
      "os": "Windows 10/11 Version 1909 or newer",
      "processor": "Intel Core i3-10100, AMD Ryzen 3 3100",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660, AMD Radeon RX 5500 XT 8GB",
      "storage": "150 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10/11 Version 1909 or newer",
      "processor": "Intel Core i7-11700, AMD Ryzen 7 5700X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3070, AMD Radeon RX 6800",
      "storage": "150 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "ghost-of-tsushima-directors-cut": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3-7100 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 5500 XT",
      "storage": "75 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8600 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 or AMD Radeon RX 5600 XT",
      "storage": "75 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "the-last-of-us-part-i": {
    "minimum": {
      "os": "Windows 10 (Version 1909 or Newer)",
      "processor": "AMD Ryzen 5 1500X, Intel Core i7-4770K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 470 (4 GB), AMD Radeon RX 6500 XT (4 GB), NVIDIA GeForce GTX 970 (4 GB), NVIDIA GeForce GTX 1050 Ti (4 GB)",
      "storage": "100 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10 (Version 1909 or Newer)",
      "processor": "AMD Ryzen 5 3600X, Intel Core i7-8700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 XT (8 GB), AMD Radeon RX 6600 XT (8 GB), NVIDIA GeForce RTX 2070 SUPER (8 GB), NVIDIA GeForce RTX 3060 (8 GB)",
      "storage": "100 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "requirementsSource": "Steam"
  },
  "uncharted-legacy-of-thieves-collection": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5-4430, AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 960 (4 GB), AMD R9 290X (4 GB)",
      "directX": "Version 12",
      "storage": "126 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i7-4770, AMD Ryzen 5 1500X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 (6 GB), AMD RX 570 (4 GB)",
      "directX": "Version 12",
      "storage": "126 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ratchet-clank-rift-apart": {
    "minimum": {
      "os": "Windows 10 (version 1909 or higher)",
      "processor": "Intel Core i3-8100 or AMD Ryzen 3 3100",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon RX 470",
      "storage": "75 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10 (version 1909 or higher)",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 or AMD Radeon RX 5700",
      "storage": "75 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "returnal": {
    "minimum": {
      "os": "Windows 10 64-bit (version 1903)",
      "processor": "Intel Core i5-6400 (4 core 2.7GHz) AMD Ryzen 5 1500X (4 core 3.5GHz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6 GB) AMD Radeon RX 580 (8 GB)",
      "storage": "60 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10 64-bit (version 1903)",
      "processor": "Intel i7-8700 (6 core 3.7 GHz) AMD Ryzen 7 2700X (8 core 3.7 GHz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2070 Super (8 GB) AMD Radeon RX 6700 XT (12 GB)",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dying-light": {
    "minimum": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit",
      "processor": "Intel Core i5-2500 @3.3 GHz / AMD FX-8320 @3.5 GHz",
      "memory": "4 GB RAM DDR3",
      "storage": "40 GB free space",
      "graphics": "NVIDIA GeForce GTX 560 / AMD Radeon HD 6870 (1GB VRAM)",
      "directX": "Version 11",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboard, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "recommended": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit",
      "processor": "Intel Core i5-4670K @3.4 GHz / AMD FX-8350 @4.0 GHz",
      "memory": "8 GB RAM DDR3",
      "storage": "40 GB free space",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 290 (2GB VRAM)",
      "directX": "Version 11",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboard, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "requirementsSource": "Steam"
  },
  "dying-light-2-stay-human": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3-9100 / AMD Ryzen 3 2300X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 560 (4GB VRAM)",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "AMD / Intel CPU running at 3.6 GHz or higher: AMD Ryzen 5 3600X or Intel i5-8600K or newer",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 6GB or AMD RX Vega 56 8GB or newer",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dead-island": {
    "minimum": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-2500 @3.3 GHz / AMD FX-8320 @3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 Ti / AMD Radeon HD 6870 (1GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "recommended": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-4670K @3.4 GHz / AMD FX-8350 @4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 290 (2GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "requirementsSource": "Steam"
  },
  "dead-island-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD FX-9590 / Intel Core i7-7700HQ",
      "memory": "10 GB RAM",
      "graphics": "Radeon R9 390X (8192 VRAM) / GeForce GTX 1060 (6144 VRAM)",
      "directX": "Version 12",
      "storage": "70 GB GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Ryzen 5 5600X / Intel Core i9-9900k",
      "memory": "10 GB RAM",
      "graphics": "Radeon RX 6800 XT (16384 VRAM) / GeForce RTX 2070 Super (8192 MB)",
      "directX": "Version 12",
      "storage": "70 GB GB available space"
    },
    "requirementsSource": "Steam"
  },
  "metro-2033-redux": {
    "minimum": {
      "os": "Windows Vista, 7 or 8 (64-bit only)",
      "processor": "Dual Core CPU (2.2+ GHz Dual Core CPU or better)",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10, Shader Model 4 compliant graphics cards (GeForce 8800 GT 512 MB, GeForce GTS 250, etc)",
      "directX": "Version 10",
      "storage": "10 GB available space",
      "additionalNotes": "64-bit only"
    },
    "recommended": {
      "os": "Windows 7 or 8 (64-bit only)",
      "processor": "Any Quad Core or 3.0+ GHz Dual Core CPU",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 compliant graphics card (GeForce GTX 480 and above)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "64-bit only"
    },
    "requirementsSource": "Steam"
  },
  "metro-last-light-redux": {
    "minimum": {
      "os": "Windows Vista, 7 or 8 (64-bit only)",
      "processor": "Dual Core CPU (2.2+ GHz Dual Core CPU or better)",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10, Shader Model 4 compliant graphics cards (GeForce 8800 GT 512 MB, GeForce GTS 250, etc)",
      "directX": "Version 10",
      "storage": "10 GB available space",
      "additionalNotes": "64-bit only"
    },
    "recommended": {
      "os": "Windows 7 or 8 (64-bit only)",
      "processor": "Any Quad Core or 3.0+ GHz Dual Core CPU",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 compliant graphics card (GeForce GTX 480 and above)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "(64-bit only)"
    },
    "requirementsSource": "Steam"
  },
  "metro-exodus": {
    "minimum": {
      "os": "Windows 7/8/10",
      "processor": "Intel Core i5-4440 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 670 / GeForce GTX 1050 / AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "59 GB available space",
      "additionalNotes": "Enhanced Edition requires Nvidia RTX or AMD RX GPU"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4770k or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1070 / GeForce RTX 2060 / AMD RX VEGA 56",
      "directX": "Version 12",
      "storage": "59 GB available space",
      "additionalNotes": "Enhanced Edition requires Nvidia RTX or AMD RX GPU"
    },
    "requirementsSource": "Steam"
  },
  "doom": {
    "minimum": {
      "os": "Windows 7/8.1/10 (64-bit versions)",
      "processor": "Intel Core i5-2400/AMD FX-8320 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 670 2GB/AMD Radeon HD 7870 2GB or better",
      "storage": "55 GB available space",
      "additionalNotes": "Requires Steam activation and broadband internet connection for Multiplayer and SnapMap"
    },
    "recommended": {
      "os": "Windows 7/8.1/10 (64-bit versions)",
      "processor": "Intel Core i7-3770/AMD FX-8350 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 4GB/AMD Radeon R9 290 4GB or better",
      "storage": "55 GB available space",
      "additionalNotes": "Requires Steam activation and broadband internet connection for Multiplayer and SnapMap"
    },
    "requirementsSource": "Steam"
  },
  "doom-eternal": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5 @ 3.3 GHz / AMD Ryzen 3 @ 3.1 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050Ti (4GB), GTX 1060 (3GB) / AMD Radeon R9 280 (3GB), RX 470 (4GB)",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7-6700K / AMD Ryzen 7 1800X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1080 (8GB), RTX 2060 (6GB) / AMD Radeon RX Vega 56 (8GB)",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "doom-the-dark-ages": {
    "minimum": {
      "os": "Windows 10 64-Bit / Windows 11 64-Bit",
      "processor": "AMD Zen 2 or Intel 10th Generation CPU @3.2Ghz with 8 cores / 16 threads or better (examples: AMD Ryzen 7 3700X or better, or Intel Core i7 10700K or better)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA or AMD hardware Raytracing-capable GPU with 8GB dedicated VRAM or better (examples: NVIDIA RTX 2060 SUPER or better, AMD RX 6600 or better)",
      "storage": "100 GB available space",
      "additionalNotes": "1080p / 60 FPS / Low Quality Settings, NVME SSD storage required"
    },
    "recommended": {
      "os": "Windows 10 64-Bit / Windows 11 64-Bit",
      "processor": "AMD Zen 3 or Intel 12th Generation CPU @3.2Ghz with 8 cores / 16 threads or better (examples: AMD Ryzen 7 5700X or better, or Intel Core i7 12700K or better)",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA or AMD hardware Raytracing-capable GPU with 10GB dedicated VRAM or better (examples: NVIDIA RTX 3080 or better, AMD RX 6800 or better)",
      "storage": "100 GB available space",
      "additionalNotes": "1440p / 60 FPS / High Quality Settings, NVME SSD storage required"
    },
    "requirementsSource": "Steam"
  },
  "wolfenstein-the-new-order": {
    "minimum": {
      "os": "64-bit Windows 7/Windows 8",
      "processor": "Intel Core i7 or equivalent AMD",
      "memory": "4 GB RAM",
      "graphics": "GeForce 460, ATI Radeon HD 6850",
      "storage": "50 GB available space"
    },
    "recommended": {
      "additionalNotes": "AMD Radeon users: Please install AMD Catalyst 14.4"
    },
    "requirementsSource": "Steam"
  },
  "wolfenstein-ii-the-new-colossus": {
    "minimum": {
      "os": "Win7, 8.1, or 10 (64-Bit versions)",
      "processor": "AMD FX-8350/Ryzen 5 1400 or Intel Core i5-3570/i7-3770",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 770 4GB/AMD Radeon R9 290 4GB or better",
      "storage": "55 GB available space"
    },
    "recommended": {
      "os": "Win7, 8.1, or 10 64-Bit",
      "processor": "AMD FX-9370/Ryzen 5 1600X or Intel Core i7-4770",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB/AMD Radeon RX 470 4GB or better",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "starfield": {
    "minimum": {
      "os": "Windows 10 version 21H1 (10.0.19043)",
      "processor": "AMD Ryzen 5 2600X, Intel Core i7-6800K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700, NVIDIA GeForce GTX 1070 Ti",
      "directX": "Version 12",
      "storage": "125 GB available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 3600X, Intel Core i5-10600K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6800 XT, NVIDIA GeForce RTX 2080",
      "directX": "Version 12",
      "storage": "125 GB available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Official publisher"
  },
  "fallout-4": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "Intel Core i5-2300 2.8 GHz/AMD Phenom II X4 945 3.0 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 550 Ti 2GB/AMD Radeon HD 7870 2GB or equivalent",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "Intel Core i7 4790 3.6 GHz/AMD FX-9590 4.7 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 780 3GB/AMD Radeon R9 290X 4GB or equivalent",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "fallout-3": {
    "minimum": {
      "os": "Windows XP/Vista",
      "processor": "2.4 Ghz Intel Pentium 4 or equivalent processor",
      "memory": "1 GB (XP)/ 2 GB (Vista)",
      "storage": "7 GB"
    },
    "recommended": {
      "os": "Windows XP/Vista",
      "processor": "Intel Core 2 Duo processor",
      "memory": "2 GB System RAM",
      "storage": "7 GB"
    },
    "requirementsSource": "Steam"
  },
  "fallout-new-vegas": {
    "minimum": {
      "os": "Windows 7/Vista/XP",
      "processor": "Dual Core 2.0GHz",
      "memory": "2GB RAM",
      "storage": "10GB free space",
      "graphics": "NVIDIA GeForce 6 series, ATI 1300XT series"
    },
    "requirementsSource": "Steam"
  },
  "the-elder-scrolls-v-skyrim-special-edition": {
    "minimum": {
      "os": "Windows 7/8.1/10 (64-bit Version)",
      "processor": "Intel i5-750/AMD Phenom II X4-945",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 470 1GB /AMD HD 7870 2GB",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8.1/10 (64-bit Version)",
      "processor": "Intel i5-2400/AMD FX-8320",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 780 3GB /AMD R9 290 4GB",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-elder-scrolls-iv-oblivion": {
    "minimum": {
      "os": "Windows XP, Windows 2000, Windows XP 64-Bit",
      "processor": "2 Ghz Intel Pentium 4 or equivalent",
      "memory": "512 MB",
      "graphics": "128 MB Direct3D compatible video card and DirectX 9.0 compatible driver",
      "directX": "DirectX 9.0c",
      "storage": "4.6 GB"
    },
    "requirementsSource": "Steam"
  },
  "the-elder-scrolls-online": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 2300 or AMD FX4350",
      "memory": "4 GB RAM",
      "graphics": "Direct X 11.0 compliant video card with 1GB RAM (NVIDIA GeForce 560 or AMD Radeon 6870)",
      "directX": "Version 11",
      "storage": "150 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 2300 or AMD FX4350",
      "memory": "8 GB RAM",
      "graphics": "Direct X 11.0 compliant video card with 4GB of RAM (NVIDIA GeForce GTX 970 or AMD Radeon RX 570) or higher",
      "directX": "Version 11",
      "storage": "150 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "pathfinder-wrath-of-the-righteous": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel(R) Core(TM) i3-2310M CPU @ 2.10GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce 940M",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7 CPU 920 @ 2.67GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "pathfinder-kingmaker": {
    "minimum": {
      "os": "Windows 7 64-bit or newer",
      "processor": "Intel Celeron 1037U @ 1.80GHz",
      "memory": "4 GB RAM",
      "graphics": "Intel HD Graphics 3000",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit or newer",
      "processor": "Intel Core i7 CPU 920 @ 2.67GHz",
      "memory": "8 GB RAM",
      "graphics": "ATI Radeon HD 5770 or NVIDIA GeForce GTX 960M",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "pillars-of-eternity": {
    "minimum": {
      "os": "Windows Vista 64-bit or newer",
      "processor": "Intel Core i3-2100T @ 2.50 GHz / AMD Phenom II X3 B73",
      "memory": "4 GB RAM",
      "graphics": "ATI Radeon HD 4850 or NVIDIA GeForce 9600 GT",
      "storage": "14 GB available space"
    },
    "recommended": {
      "os": "Windows Vista 64-bit or newer",
      "processor": "Intel Core i5-2400 @ 3.10 GHz / AMD Phenom II X6 1100T",
      "memory": "8 GB RAM",
      "graphics": "Radeon HD 7700 or NVIDIA GeForce GTX 570",
      "storage": "14 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "pillars-of-eternity-ii-deadfire": {
    "minimum": {
      "os": "Windows Vista 64-bit or newer",
      "processor": "Intel Core i3-2100T @ 2.50 GHz / AMD Phenom II X3 B73",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 Compatible",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit or newer",
      "processor": "Intel Core i5-2400 @ 3.10 GHz / AMD Phenom II X6 1100T",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wasteland-3": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3.3 GHz or better, or AMD Equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 760 or AMD Equivalent",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-3770 GHz or better, or AMD Equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6GB), or AMD RX 480 (8GB)",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wasteland-2": {
    "minimum": {
      "os": "Windows XP/Vista/7/8/8.1/10 (64 bit)",
      "processor": "Intel Core 2 Duo or AMD equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 260 or Radeon HD 4850 (512 MB VRAM)",
      "directX": "Version 9.0c",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/8.1/10 (64 bit)",
      "processor": "Intel i5 series or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 or Radeon HD 5770 (1 GB VRAM)",
      "directX": "Version 10",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "disco-elysium": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core 2 Duo",
      "memory": "2 GB RAM",
      "graphics": "DirectX 11 compatible video card (integrated or dedicated with min 512MB memory)",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10",
      "processor": "Intel Core i7 or AMD 1800 equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce 1060 or equivalent",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "persona-5-royal": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790, 3.4 GHz | AMD Ryzen 5 1500X, 3.5 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB",
      "directX": "Version 11",
      "storage": "41 GB available space",
      "additionalNotes": "Low 720p @ 60 FPS. Requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790, 3.4 GHz | AMD Ryzen 5 1500X 3.5 Ghz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 760, 2 GB | AMD Radeon HD 7870, 2 GB",
      "directX": "Version 11",
      "storage": "41 GB available space",
      "additionalNotes": "High 1080p @ 60 FPS. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "persona-3-reload": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300, AMD FX-4350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti, 2 GB; AMD Radeon HD 7850, 2 GB",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "Performance Target: 720p, low graphics settings, @ 30 FPS. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790, AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650, 4 GB, AMD Radeon R9 290X, 4 GB",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "Performance Target: 1080p, high graphics settings, @ 60 FPS. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "persona-4-golden": {
    "minimum": {
      "os": "Windows 8.1",
      "processor": "Intel Core 2 Duo E8400 | AMD Phenom II X2 550",
      "memory": "2 GB RAM",
      "graphics": "Nvidia GeForce GTS 450 | AMD Radeon HD 5770",
      "directX": "Version 11",
      "storage": "14 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-650 | AMD Phenom X4 940",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 460 | AMD Radeon HD 6870",
      "directX": "Version 11",
      "storage": "14 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "like-a-dragon-infinite-wealth": {
    "minimum": {
      "os": "Windows 10 1903 (OS Build 18362)",
      "processor": "Intel Core i5-3470, 3.2 GHz or AMD Ryzen 3 1200, 3.1 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960, 4 GB or AMD Radeon RX 460, 4 GB or Intel Arc A380, 6 GB",
      "directX": "Version 12",
      "storage": "82 GB available space",
      "additionalNotes": "1080p Low @ 30 FPS w/ Balanced FSR 1.0, requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 1903 (OS Build 18362)",
      "processor": "Intel Core i7-4790, 3.6 GHz or AMD Ryzen 5 1600, 3.2 GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060, 6 GB or AMD Radeon RX 5700, 8 GB or Intel Arc A750, 8 GB",
      "directX": "Version 12",
      "storage": "82 GB available space",
      "additionalNotes": "1080p High @ 60 FPS w/o FSR, requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "like-a-dragon-gaiden": {
    "minimum": {
      "os": "Windows 10 1903 (OS Build 18362)",
      "processor": "Intel Core i5-3470, 3.2 GHz or AMD Ryzen 3 1200, 3.1 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960, 4 GB or AMD Radeon RX 460, 4 GB or Intel Arc A380, 6 GB",
      "directX": "Version 12",
      "storage": "98 GB available space",
      "additionalNotes": "1080p Low @ 30 FPS w/ Balanced FSR 1.0, requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 1903 (OS Build 18362)",
      "processor": "Intel Core i7-4790, 3.6 GHz or AMD Ryzen 5 1600, 3.2 GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060, 6 GB or AMD Radeon RX 5700, 8 GB or Intel Arc A750, 8 GB",
      "directX": "Version 12",
      "storage": "98 GB available space",
      "additionalNotes": "1080p High @ 60 FPS w/o FSR, requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "yakuza-0": {
    "minimum": {
      "os": "Windows 7 64Bit",
      "processor": "Intel Core i5-3470 | AMD FX-6300",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 560 | AMD Radeon HD 6870",
      "additionalNotes": "GPU with a gpumark of : 2600 to 3100, CPU with a cpumark of 4500 to 6300. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7-6700, 3.4 GHz / AMD Ryzen 7 1700, 3.7 GHz",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070, 8 GB / Radeon RX Vega 56, 8GB",
      "additionalNotes": "Pre-set Graphics Setting: High - Target FPS: 60FPS @1080p. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "yakuza-kiwami": {
    "minimum": {
      "os": "Windows 7 64Bit",
      "processor": "Intel Core i5-3470 | AMD FX-6300",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 560 | AMD Radeon HD 6870",
      "additionalNotes": "PU with a gpumark of : 2600 to 3100, CPU with a cpumark of 4500 to 6300. Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7-6700, 3.4 GHz / AMD Ryzen 7 1700, 3.7 GHz",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070, 8 GB / Radeon RX Vega 56, 8GB",
      "additionalNotes": "Pre-set Graphics Setting: High - Target FPS: 60FPS @1080p. Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "yakuza-kiwami-2": {
    "minimum": {
      "os": "Windows 7 (64-Bit Required)",
      "processor": "Intel Core i5-3470, 3.2 GHz / AMD Ryzen 3 1200, 3.1 GHz",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 660, 2 GB / Radeon HD 7870, 2 GB",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "Pre-set Graphics Setting: Low, Target FPS: 30FPS (1080p at 75% render scale) Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 (64-Bit Required)",
      "processor": "Intel Core i7-6700, 3.4 GHz / AMD Ryzen 7 1700, 3.7 GHz",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070, 8 GB / Radeon RX Vega 56, 8GB",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "Pre-set Graphics Setting: High, Target FPS: 60FPS @1080p. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "yakuza-like-a-dragon": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470 | AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660, 2 GB | AMD Radeon HD 7870, 2 GB",
      "storage": "40 GB available space",
      "additionalNotes": "Requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-6700 | AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060, 3 GB | AMD Radeon RX 580, 4 GB",
      "storage": "60 GB available space",
      "additionalNotes": "Requires a CPU which supports the AVX and SSE4.2 instruction set. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "metaphor-refantazio": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470 or AMD FX-6300",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti, 4GB or AMD Radeon R7 360, 4GB or Intel Arc A310, 4GB",
      "directX": "Version 11",
      "storage": "93 GB available space",
      "additionalNotes": "720p @ 30 FPS. A CPU with AVX support is required. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-7600 or Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970, 4GB or AMD Radeon RX 480, 4GB or Intel Arc A380, 6GB",
      "directX": "Version 11",
      "storage": "93 GB available space",
      "additionalNotes": "1080p @ 60 FPS. A CPU with AVX support is required. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-vii-remake-intergrade": {
    "minimum": {
      "os": "Windows 10 64-bit (ver. 2004 or later)",
      "processor": "AMD FX-8350 / Intel Core i5-3330",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 480 / NVIDIA GeForce GTX 780 / 3GB VRAM required",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "Assuming a Resolution of 1920 x 1080"
    },
    "recommended": {
      "os": "Windows 10 64-bit (ver. 2004 or later)",
      "processor": "AMD Ryzen 3 3100 / Intel Core i7-3770",
      "memory": "12 GB RAM",
      "graphics": "AMD Radeon RX 5700 / NVIDIA GeForce GTX 1080 / 8GB VRAM required",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "Assuming a Resolution of 2560 x 1440 (This title supports max resolution of 3840 x 2160)"
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-vii-rebirth": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 5 1400 / Intel Core i3-8100",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6600 (RX 6600 or above required) / Intel Arc A580 / NVIDIA GeForce RTX 2060 (RTX series required)",
      "directX": "Version 12",
      "storage": "155 GB available space",
      "additionalNotes": "1080P / 30FPS (Graphics Quality Preset “Low”), SSD Required. Graphics Cards with Shader Model 6.6 support and OS with DirectX 12 Ultimate support required. 12GB VRAM or above recommended to play on 4k resolution."
    },
    "recommended": {
      "os": "Windows 11 64-bit",
      "processor": "AMD Ryzen 5 5600 or Ryzen 7 3700X / Intel Core i7-8700 or Core i5-10400",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6700 XT / NVIDIA GeForce RTX 2070",
      "directX": "Version 12",
      "storage": "155 GB available space",
      "additionalNotes": "1080p / 60FPS (Graphics Quality Preset “Medium”), SSD Required. 12GB VRAM or above recommended to play on 4k resolution."
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xv-windows-edition": {
    "minimum": {
      "os": "Windows 7 SP1/ Windows 8.1 / Windows 10 64-bit",
      "processor": "Intel Core i5-2500（3.3GHz and above）/ AMD FX-6100 （3.3GHz and above）",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 / NVIDIA GeForce GTX 1050 / AMD Radeon R9 280",
      "directX": "Version 11",
      "storage": "100 GB available space",
      "additionalNotes": "720p 30fps"
    },
    "recommended": {
      "os": "Windows 7 SP1/ Windows 8.1 / Windows 10 64-bit",
      "processor": "Intel Core i7-3770（3.4GHz and above）/ AMD FX-8350（4.0 GHz and above）",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6 GB VRAM / Radeon RX 480",
      "directX": "Version 11",
      "storage": "100 GB available space",
      "additionalNotes": "1080p 30fps"
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xvi": {
    "minimum": {
      "os": "Windows 10 / 11 64-bit",
      "processor": "AMD Ryzen 5 1600 / Intel Core i5-8400",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 / Intel Arc A580 / NVIDIA GeForce GTX 1070",
      "directX": "Version 12",
      "storage": "170 GB available space",
      "additionalNotes": "30FPS at 720p expected. SSD required. VRAM 8GB or above."
    },
    "recommended": {
      "os": "Windows 10 / 11 64-bit",
      "processor": "AMD Ryzen 7 5700X / Intel Core i7-10700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6700 XT / NVIDIA GeForce RTX 2080",
      "directX": "Version 12",
      "storage": "170 GB available space",
      "additionalNotes": "60FPS at 1080p expected. SSD required. VRAM 8GB or above."
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xiv-online": {
    "minimum": {
      "os": "Windows 11 64 bit",
      "processor": "Intel Corei5-8400 or higher",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or higher, AMD Radeon RX 480 or higher",
      "directX": "Version 11",
      "storage": "140 GB available space",
      "additionalNotes": "System Requirements may be subject to change. If you are using a router, please set up your ports so that the below packets can pass through. [Ports that may be used] TCP：80, 443, 54992～54994, 55006～55007, 55021～55040"
    },
    "recommended": {
      "os": "Windows 11 64 bit",
      "processor": "Intel Corei7-9700 or higher",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 or higher, AMD Radeon RX 5600 XT or higher",
      "directX": "Version 11",
      "storage": "140 GB available space",
      "additionalNotes": "System Requirements may be subject to change. If you are using a router, please set up your ports so that the below packets can pass through. [Ports that may be used] TCP：80, 443, 54992～54994, 55006～55007, 55021～55040"
    },
    "requirementsSource": "Steam"
  },
  "monster-hunter-world": {
    "minimum": {
      "os": "WINDOWS 10 (64-bit required)",
      "processor": "Intel Core i5 4460 or Core i3 9100F or AMD FX-6300 or Ryzen 3 3200G",
      "memory": "8 GB RAM",
      "graphics": "NVIDIAGeForceGTX 760 or GTX1050 or AMD Radeon R7 260x or RX 560",
      "directX": "Version 11",
      "storage": "52 GB available space",
      "additionalNotes": "- These specs allow for the game to be played in 1080p/30fps with graphics settings at \"Low\". - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "WINDOWS 10 (64-bit required)",
      "processor": "Intel Core i7 3770 or Core i3 8350 or Core i3 9350F / AMD Ryzen 5 1500X or Ryzen 5 3400G",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (VRAM 3GB) or GTX 1650 / AMD Radeon RX 480 or RX 570",
      "directX": "Version 11",
      "storage": "52 GB available space",
      "additionalNotes": "- These specs allow for the game to be played in 1080p/30fps with graphics settings at \"High\". - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "monster-hunter-rise": {
    "minimum": {
      "os": "Windows 10 （64-bit）",
      "processor": "Intel Core i3-4130 or Core i5-3470 or AMD FX-6100",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GT 1030 (DDR4) or AMD Radeon RX 550",
      "directX": "Version 12",
      "storage": "36 GB available space",
      "additionalNotes": "1080p/30fps when graphics settings are set to \"Low\"."
    },
    "recommended": {
      "os": "Windows 10 （64-bit）",
      "processor": "Intel Core i5-4460 or AMD FX-8300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (VRAM 3GB) or AMD Radeon RX 570 (VRAM 4GB)",
      "directX": "Version 12",
      "storage": "36 GB available space",
      "additionalNotes": "1080p/30fps when graphics settings are set to \"Average\"."
    },
    "requirementsSource": "Steam"
  },
  "monster-hunter-wilds": {
    "minimum": {
      "os": "Windows10 (64-bit Required)/Windows11 (64-bit Required)",
      "processor": "Intel Core i5-10400 or Intel Core i3-12100 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660(VRAM 6GB) or AMD Radeon RX 5500 XT(VRAM 8GB)",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "SSD required. This game is expected to run at 1080p (upscaled from 720 native resolution) / 30 fps under the \"Lowest\" graphics setting. DirectStorage supported."
    },
    "recommended": {
      "os": "Windows10 (64-bit Required)/Windows11 (64-bit Required)",
      "processor": "Intel Core i5-10400 or Intel Core i3-12100 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 Super(VRAM 8GB) or AMD Radeon RX 6600(VRAM 8GB)",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "SSD required. This game is expected to run at 1080p / 60 fps (with Frame Generation enabled) under the \"Medium\" graphics setting. DirectStorage supported."
    },
    "requirementsSource": "Steam"
  },
  "dragons-dogma-dark-arisen": {
    "minimum": {
      "os": "Windows Vista or newer (32 or 64 bit)",
      "processor": "Intel Core i5 660 CPU or equivalent",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD 5870 or equivalent",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "1) Supports Keyboard+Mouse and XInput/DirectInput devices including Xbox 360, Xbox One, DualShock4 and Steam Controller. 2) Some high end integrated graphics chips and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "recommended": {
      "os": "Windows 7/8/10",
      "processor": "Intel Core i7-4770K or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or equivalent",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "1) Supports Keyboard+Mouse and XInput/DirectInput devices including Xbox 360, Xbox One, DualShock4 and Steam Controller. 2) Some high end integrated graphics chips and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "requirementsSource": "Steam"
  },
  "dragons-dogma-2": {
    "minimum": {
      "os": "Windows 11 (64 bit)",
      "processor": "Intel Core i5 8500 / AMD Ryzen 5 3500",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 / AMD Radeon RX 5500 XT with 8GB VRAM",
      "directX": "Version 12",
      "additionalNotes": "Supports 1080p gameplay (using upscaler)/45-60fps when selecting Prioritize Performance in Graphics Quality. Note: Frame rate may drop when the processing load is high. NVIDIA GeForce RTX 2080 Ti or AMD Radeon RX 6800 are required to support Ray Tracing. SSD recommended."
    },
    "recommended": {
      "os": "Windows 11 (64 bit)",
      "processor": "Intel Core i7-10700 / AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 Super / AMD Radeon RX 6600 XT",
      "directX": "Version 12",
      "additionalNotes": "Supports 1080p gameplay (using upscaler)/60fps when selecting Prioritize Performance in Graphics Quality. Note: Frame rate may drop when the processing load is high. NVIDIA GeForce RTX 2080 Ti or AMD Radeon RX 6800 are required to support Ray Tracing. SSD recommended."
    },
    "requirementsSource": "Steam"
  },
  "nioh-complete-edition": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5 3550 or over",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 VRAM 3GB or over AMD Radeon R9 280 VRAM 3GB or over",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7 4770K or over",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 VRAM 6GB or over AMD Radeon R9 380X VRAM 4GB or over",
      "directX": "Version 11",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "nioh-2-the-complete-edition": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5 4460 or over",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or over, VRAM 4GB or over",
      "directX": "Version 11",
      "storage": "85 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7 6700K or over",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 SUPER or over, VRAM 6GB or over",
      "directX": "Version 11",
      "storage": "85 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wo-long-fallen-dynasty": {
    "minimum": {
      "os": "Windows 10, Windows 11, 64bit",
      "processor": "Intel Core i5-8400、AMD Ryzen 5 3400G",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1650 4GB、Radeon RX 570 4GB",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "Based on an HDD, 720p, 30 fps environment, and Graphics Settings set to \"Best Performance.\""
    },
    "recommended": {
      "os": "Windows 10, Windows 11, 64bit",
      "processor": "Intel Core i7-8700、AMD Ryzen 5 3600XT",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2060 6GB、Radeon RX 5700XT 8GB",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "Based on an HDD, 1080p, 60 fps environment, and Graphcs Settings set to \"Standard.\""
    },
    "requirementsSource": "Steam"
  },
  "lords-of-the-fallen": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "intel i5 8400 | AMD Ryzen 5 2600",
      "memory": "12 GB RAM",
      "graphics": "6GBs VRAM | NVIDIA GTX-1060 | AMD Radeon RX 590",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "720p Low Quality Settings (30FPS) | SSD (Preferred) | HDD (Supported)"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "intel i7 8700 | AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "8GBs VRAM | NVIDIA RTX-2080 | AMD Radeon RX 6700",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "1080p High Quality Settings (60FPS) | SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "remnant-from-the-ashes": {
    "minimum": {
      "os": "Windows 7 / 8 / 10 64 bit",
      "processor": "Intel Core i3-7350K (4.20 GHz) or better",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 470",
      "directX": "Version 11"
    },
    "recommended": {
      "os": "Windows 7 / 8 / 10 64 bit",
      "processor": "Intel Core i5-4590 (3.70 GHz) or better",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970",
      "directX": "Version 11"
    },
    "requirementsSource": "Steam"
  },
  "remnant-ii": {
    "minimum": {
      "os": "Win 10",
      "processor": "Intel Core i5-7600 / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1650 / AMD Radeon RX 590",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Win 10",
      "processor": "Intel i5-10600k / AMD R5 3600",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2060 / AMD Radeon RX 5700",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mortal-shell": {
    "minimum": {
      "os": "Windows 7 SP1 or newer",
      "processor": "Intel Core i5-4590 or AMD FX 8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 or AMD Radeon R9 290",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7 or AMD Ryzen 7",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1070 or AMD Radeon RX Vega 56",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "code-vein": {
    "minimum": {
      "os": "Windows 7 SP1 or Windows 10 (64-bit)",
      "processor": "Intel Core i5-2300",
      "memory": "6 GB RAM",
      "graphics": "GeForce GTX 760 or Radeon HD 7850",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 7 SP1 or Windows 10 (64-bit)",
      "processor": "Intel Core i5-7400 or AMD Ryzen 3 2200G",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960 or Radeon R9 380X",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "tales-of-arise": {
    "minimum": {
      "os": "Windows 10 (64-bit Only)",
      "processor": "Intel Core i5-2300 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 760 or Radeon HD 7950",
      "directX": "Version 11",
      "storage": "45 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 (64-bit Only)",
      "processor": "Intel Core i5-4590 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 970 or Radeon R9 390",
      "directX": "Version 11",
      "storage": "45 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "scarlet-nexus": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470 | AMD FX-8350",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 760, 2 GB | AMD Radeon HD 7970, 3 GB",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-4690K | AMD Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970, 4 GB | AMD Radeon R9 290X, 4 GB",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "nier-automata": {
    "minimum": {
      "os": "Windows 7 /8.1 /10 64bit",
      "processor": "Intel Core i3 2100 or AMD A8-6500",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 VRAM 2GB or AMD Radeon R9 270X VRAM 2GB",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Mouse, keyboard and game pad (XInput only). Screen resolution: 1280x720. This product only supports MS-IME keyboard input. There is a possibility that other IME will not function correctly with it."
    },
    "recommended": {
      "os": "Windows 8.1 /10 64bit",
      "processor": "Intel Core i5 4670 or AMD A10-7850K",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 980 VRAM 4GB or AMD Radeon R9 380X VRAM 4GB",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Mouse, keyboard and game pad (XInput only). Screen resolution: 1920x1080. Depending on the monitor and PC graphics card environment and setup used, this title can expand its display resolution to 4K. However, please be aware that 4K resolutions are not officially supported. This product only supports MS-IME keyboard input. There is a possibility that other IME will not function correctly with it."
    },
    "requirementsSource": "Steam"
  },
  "nier-replicant-ver-1-22474487139": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 3 1300X; Intel Core i5-6400",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 270X; NVIDIA GeForce GTX 960",
      "directX": "Version 11",
      "storage": "26 GB available space",
      "additionalNotes": "60 FPS @ 1280x720"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 3 1300X; Intel Core i5-6400",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX Vega 56; NVIDIA GeForce GTX 1660",
      "directX": "Version 11",
      "storage": "26 GB available space",
      "additionalNotes": "60 FPS @ 1920x1080"
    },
    "requirementsSource": "Steam"
  },
  "hogwarts-legacy": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-6600 (3.3Ghz) / AMD Ryzen 5 1400 (3.2Ghz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 4GB / AMD Radeon RX 470 4GB",
      "directX": "Version 12",
      "storage": "85 GB available space",
      "additionalNotes": "SSD (Preferred), HDD (Supported), 720p/30 fps, Low Quality Settings."
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7-8700 (3.2Ghz) / AMD Ryzen 5 3600 (3.6 Ghz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1080 Ti / AMD Radeon RX 5700 XT / INTEL Arc A770",
      "directX": "Version 12",
      "storage": "85 GB available space",
      "additionalNotes": "SSD, 1080p/60 fps, High Quality Settings."
    },
    "requirementsSource": "Official publisher"
  },
  "star-wars-outlaws": {
    "minimum": {
      "os": "Windows 10, Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen 5 3600 @ 3.6 GHz, Intel Core i7-8700K @ 3.70 GHz, or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 (6 GB), AMD RX 5600XT (6 GB), Intel Arc A750 (8 GB, with ReBAR on) or better",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "SSD Required. Visual settings: 1080p at 30 frames per second, Low graphics preset, Upscaler set to Quality"
    },
    "recommended": {
      "os": "Windows 10, Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen 5 5600X @ 3.7 GHz, Intel Core i5-10400 @ 2.9 GHz, or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 Ti (8 GB), AMD Radeon RX 6700 XT (12 GB) or better",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "SSD Required. Visual settings: 1080p at 60 frames per second, High graphics preset, Upscaler set to Quality"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-squadrons": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Ryzen 3 1300X or better/i5 6600k or better",
      "memory": "8 GB RAM",
      "graphics": "Radeon HD 7850 or better/GeForce GTX 660 or better",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Ryzen 7 2700X or better/ i7-7700 or better",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX 480 (Non-VR/Minimum VR) or Radeon RX 570 (Recommended VR)/GeForce GTX 1060(Non-VR/Minimum VR) or GeForce GTX 1070 (Recommended VR)",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lego-star-wars-the-skywalker-saga": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-2400 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 750 Ti or Radeon HD 7850",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6600 or AMD Ryzen 3 3100",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 780 or Radeon R9 290",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lego-harry-potter-collection": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 3 1200 or Intel Core i5-4590",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon HD 7850 or Nvidia GeForce GTX 650",
      "directX": "Version 12",
      "storage": "14 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 3 1200 or Intel Core i5-4590",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon HD 7950 or Nvidia GeForce GTX 760",
      "directX": "Version 12",
      "additionalNotes": "SSD Recommended"
    },
    "requirementsSource": "Steam"
  },
  "lego-marvel-super-heroes": {
    "minimum": {
      "os": "WindowsXP SP3, Windows Vista/7/8 with latest service packs and updates installed",
      "processor": "AMD Athlon 64 X2 EE 3800+ (2*2000 Mhz) or similar Intel CPU, such as Intel Pentium Dual Core E2180 (2*2000 Mhz)",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 7600 GS or ATI Radeon X1950 Pro or better",
      "directX": "Version 10",
      "storage": "7 GB available space"
    },
    "recommended": {
      "os": "Windows XP/Vista/7/8",
      "processor": "AMD or Intel Quad Core running at 4*2600 Mhz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 480 or ATI Radeon HD 5850 or better",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lego-marvel-super-heroes-2": {
    "minimum": {
      "os": "Windows 7/8/8.1/10 x64",
      "processor": "Intel Core i3-3240 (2 * 3400) or equivalent, AMD Athlon X4 740 (2 * 3200) or equivalent",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 460 (1024 MB), Intel Iris Pro 5200 (shared), Radeon HD 5850 (1024 MB)",
      "directX": "Version 11",
      "storage": "16 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/8.1/10 x64",
      "processor": "Intel Core i5-4570T (2*2900) or equivalent, AMD FX-6350 (6 * 3900) or equivalent",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 750 Ti (2048 MB), Radeon HD 7970 (3072 MB)",
      "directX": "Version 11",
      "storage": "16 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "marvels-guardians-of-the-galaxy": {
    "minimum": {
      "os": "Windows 10 64 bit Build 1903",
      "processor": "AMD Ryzen 5 1400 / Intel Core i5-4460",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 570",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 bit Build 1903",
      "processor": "AMD Ryzen 5 1600 / Intel Core i7-4790",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 Super / AMD Radeon RX 590",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "marvels-midnight-suns": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 3-2200G / Intel Core i5-4430",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 470 / GeForce GTX 960 - 4GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 5-2600X / Intel Core i7-6700",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 5700 / GeForce GTX 1070",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "marvel-rivals": {
    "minimum": {
      "os": "Windows 10 64-bit (1909 or newer)",
      "processor": "Intel Core i5-6600K or AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 / AMD RX 580 / Intel Arc A380",
      "directX": "Version 12",
      "storage": "70 GB available space",
      "additionalNotes": "We recommend you install the game on SSD drive for better experience."
    },
    "recommended": {
      "os": "Windows 10 64-bit (1909 or newer)",
      "processor": "Intel Core i5-10400 or AMD Ryzen 5 5600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 (Super) / AMD RX 5700-XT / Intel Arc A750",
      "directX": "Version 12",
      "storage": "70 GB available space",
      "additionalNotes": "We recommend you install the game on SSD drive for better experience."
    },
    "requirementsSource": "Steam"
  },
  "gotham-knights": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-9600K (3.7 GHz) OR AMD Ryzen 5 3600 (3.60 GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 Ti OR AMD Radeon RX 590",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "1080p / 60fps / Low Quality Settings"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7-10700K (3.8 GHz) or AMD Ryzen 5 5600X (3.7 GHz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 or AMD Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "1080p / 60fps / High Quality Settings"
    },
    "requirementsSource": "Steam"
  },
  "batman-arkham-asylum": {
    "minimum": {
      "os": "Vista/XP",
      "processor": "3Ghz Intel or AMD or any Dual Core",
      "memory": "1GB Ram(XP)/2GB Ram",
      "graphics": "PCI Express SM3 NVidia 6600/ ATI 1300",
      "directX": "9",
      "storage": "8GB free space"
    },
    "requirementsSource": "Steam"
  },
  "batman-arkham-city": {
    "minimum": {
      "os": "Windows XP, Vista, 7",
      "processor": "Intel Core 2 Duo 2.4 GHz or AMD Athlon X2 4800+",
      "memory": "2GB RAM",
      "storage": "17 GB free hard drive space",
      "graphics": "ATI 3850HD 512 MB or NVIDIA GeForce 8800 GT 512MB",
      "directX": "9.0c"
    },
    "requirementsSource": "Steam"
  },
  "batman-arkham-knight": {
    "minimum": {
      "os": "Win 7 SP1, Win 8.1 (64-bit Operating System Required)",
      "processor": "Intel Core i5-750, 2.67 GHz | AMD Phenom II X4 965, 3.4 GHz",
      "memory": "6 GB RAM",
      "graphics": "Graphics: NVIDIA GeForce GTX 660 (2 GB Memory Minimum) | AMD Radeon HD 7870 (2 GB Memory Minimum)",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Win 7 SP1, Win 8.1 (64-bit Operating System Required)",
      "processor": "Intel Core i7-3770, 3.4 GHz | AMD FX-8350, 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 - 3 GB Memory Recommended | AMD Radeon HD 7950 - 3 GB Memory Recommended",
      "directX": "Version 11",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "batman-arkham-origins": {
    "minimum": {
      "os": "32-bit: Vista, Win 7, Win 8",
      "processor": "Intel Core 2 Duo, 2.4 GHz / AMD Athlon X2, 2.8 GHz",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8800 GTS / AMD Radeon HD 3850 or better with 512 MB of VRAM",
      "directX": "9.0c",
      "storage": "20 GB",
      "additionalNotes": "Windows XP and DirectX 9.0b and below not supported"
    },
    "recommended": {
      "os": "64-bit: Vista, Win 7, Win 8",
      "processor": "Intel Core i5-750, 2.67 GHz / AMD Phenom II X4 965, 3.4 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 / AMD Radeon HD 6950 or better with 768 MB+ of VRAM (DirectX 11 Compatible)",
      "directX": "11",
      "storage": "20 GB",
      "additionalNotes": "Windows XP and DirectX 9.0b and below not supported"
    },
    "requirementsSource": "Steam"
  },
  "suicide-squad-kill-the-justice-league": {
    "minimum": {
      "os": "Win 10 (64 bit)",
      "processor": "Intel i5-8400 or AMD Ryzen 5 1600 3.20 GHz",
      "graphics": "NVIDIA GTX 1070 or AMD Radeon RX Vega 56",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "RAM: 16 GB (2x8); SSD Recommended"
    },
    "recommended": {
      "os": "Win 10 (64 bit)",
      "processor": "Intel i7-10700K or AMD Ryzen 7 5800 X3D",
      "graphics": "NVIDIA RTX 2080 or AMD RX 6800-XT (16GiB)",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "RAM: 16 GB (2x8); SSD Recommended"
    },
    "requirementsSource": "Steam"
  },
  "middle-earth-shadow-of-mordor": {
    "minimum": {
      "os": "64-bit: Vista SP2, Win 7 SP1, Win 8.1",
      "processor": "Intel Core i5-750, 2.67 GHz | AMD Phenom II X4 965, 3.4 GHz",
      "memory": "3 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 | AMD Radeon HD 5850",
      "directX": "Version 11",
      "storage": "44 GB available space"
    },
    "recommended": {
      "os": "64-bit: Win 7 SP1, Win 8.1",
      "processor": "Intel Core i7-3770, 3.4 GHz | AMD FX-8350, 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 | AMD Radeon HD 7950",
      "directX": "Version 11",
      "storage": "57 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "middle-earth-shadow-of-war": {
    "minimum": {
      "os": "Windows 7 SP1 with Platform Update",
      "processor": "AMD FX-4350, 4.2 GHz / Intel Core i5-2300, 2.80 GHz",
      "memory": "6 GB RAM",
      "graphics": "AMD HD 7870, 2 GB / NVIDIA GTX 660, 2 GB",
      "directX": "Version 11",
      "storage": "70 GB available space",
      "additionalNotes": "X64 required"
    },
    "recommended": {
      "os": "Windows 10 Creators Update",
      "processor": "AMD FX-8350, 4.0 GHz / Intel Core i7-3770, 3.4 GHz",
      "memory": "12 GB RAM",
      "graphics": "AMD RX 480, 4 GB or RX580, 4GB / NVIDIA GTX 970, 4GB or GTX1060, 6GB",
      "directX": "Version 11",
      "storage": "70 GB available space",
      "additionalNotes": "X64 required"
    },
    "requirementsSource": "Steam"
  },
  "mad-max": {
    "minimum": {
      "os": "64 bit: Vista, Win 7, Win 8, Win 10",
      "processor": "Intel Core i5-650, 3.2 GHz or AMD Phenom II X4 965, 3.4 Ghz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660ti (2 GB Memory or higher) or AMD Radeon HD 7870 (2 GB Memory or higher)",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "PlayStation 4 controller support"
    },
    "recommended": {
      "os": "64 bit: Win 7 SP1, Win 8.1, Win 10",
      "processor": "Intel Core i7-3770, 3.4 GHz or AMD FX-8350, 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (3 GB Memory or higher) or AMD Radeon HD 7970 (3 GB Memory or higher)",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "PlayStation 4 controller support"
    },
    "requirementsSource": "Steam"
  },
  "mafia-definitive-edition": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core-i5 2550K 3.4GHz / AMD FX 8120 3.1 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core-i7 3770 3.4GHz / AMD FX-8350 4.2GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1080 / AMD Radeon RX 5700",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mafia-ii-definitive-edition": {
    "minimum": {
      "os": "Windows 8.1 64-bit",
      "processor": "Intel i5-2500K or AMD FX-8120",
      "memory": "6 GB RAM",
      "graphics": "2GB NVIDIA GeForce GTX 660 or 2GB AMD Radeon HD7870",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 64-bit",
      "processor": "Intel i7-3770 or AMD FX 8350",
      "memory": "8 GB RAM",
      "graphics": "4GB NVIDIA GeForce GTX 780 or 4GB AMD Radeon R9 290X",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mafia-iii-definitive-edition": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel I5-2500K, AMD FX-8120",
      "memory": "6 GB RAM",
      "graphics": "2GB of Video Memory & NVIDIA GeForce GTX 660, AMD Radeon HD7870",
      "storage": "50 GB available space",
      "additionalNotes": "Windows 8.1 users may need additional Windows Update files: Please Click here for information"
    },
    "recommended": {
      "os": "Windows 7 64-bit",
      "processor": "Intel I7-3770, AMD FX 8350 4.0 Ghz",
      "memory": "8 GB RAM",
      "graphics": "4GB of Video Memory & NVIDIA Geforce GTX 780 or GeForce GTX 1060, AMD Radeon R9 290X",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sleeping-dogs-definitive-edition": {
    "minimum": {
      "os": "Windows Vista 64bit, Window 7 64bit, Windows 8 64bit (32bit O/S not supported)",
      "processor": "Core 2 Duo 2.4GHz or Athlon X2 2.7GHz",
      "memory": "4 GB RAM",
      "graphics": "DirectX 10 or 11 compatible card, ATI Radeon 3870 or higher, NVIDIA GeForce 8800 GT or higher with 512MB graphics memory, Intel HD Graphics 2500 or higher",
      "directX": "Version 10",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows Vista 64bit, Window 7 64bit, Windows 8 64bit (32bit O/S not supported)",
      "processor": "Core i5-2300, Phenom II X4 940 or better",
      "memory": "8 GB RAM",
      "graphics": "DirectX 10 or 11 compatible card, ATI Radeon 7750, NVIDIA GeForce GTX 560 or higher with 1GB graphics memory, Intel HD Graphics 4000 or higher",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "saints-row": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i3-3240 / Ryzen 3 1200",
      "memory": "8192 MB RAM",
      "graphics": "GeForce GTX 970 / AMD Radeon RX 480",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5 12600 / AMD Ryzen 7 5800X",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 3080TI / AMD Radeon RX 6800XT",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "saints-row-the-third-remastered": {
    "minimum": {
      "os": "Windows 10 (720p on Low Settings)",
      "processor": "AMD / Intel CPU, running at 3.4 GHz or higher: AMD FX 6000 series or Intel Core i5-3000 series or newer is recommended.",
      "memory": "8 GB RAM",
      "graphics": "AMD/NVIDIA dedicated graphic card, with at least 4GB of dedicated VRAM and with at least DirectX 11 and Shader Model 6.0 support: AMD Radeon 500 series or NVIDIA GeForce GTX 660 or newer.",
      "directX": "Version 9.0",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (1080p on High Settings)",
      "processor": "AMD / Intel processor running at 3.5 GHz (AMD FX 8000 series or Intel Core i5 4000 series or newer is recommended).",
      "memory": "16 GB RAM",
      "graphics": "AMD/NVIDIA dedicated graphic card, with at least 6GB of dedicated VRAM (or more) and with at least DirectX 11 and Shader Model 6.1 support. (AMD Radeon RX 5700 and NVIDIA GeForce GTX 1000 series or newer.",
      "directX": "Version 9.0",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "saints-row-iv": {
    "minimum": {
      "os": "Windows Vista (x86 or x64)",
      "processor": "Intel Core 2 Quad Q6600 | AMD Athlon II x3",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 260 | AMD Radeon HD 5800 series",
      "directX": "Version 10",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (x86 or x64)",
      "processor": "Intel i3 2100T | AMD Phenom II x4 or higher",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 560 | AMD Radeon HD 6800 series or higher",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "saints-row-2": {
    "minimum": {
      "processor": "2.0 GHz Intel Dual-Core Pentium IV or equivalent or AMD Dual-Core Athlon XP or equivalent",
      "memory": "1 GB system RAM",
      "graphics": "128MB 3D graphics card with Shader Model 3.0 support (i.e. 7600 NVidia card or better, ATI X1300 card or better)",
      "directX": "DirectX 9.0c",
      "storage": "15 GB of Hard Drive Space"
    },
    "recommended": {
      "processor": "3.2 GHz Intel Dual-Core Pentium IV or equivalent or AMD Dual-Core Athlon XP or equivalent",
      "memory": "2 GB system RAM",
      "graphics": "256MB 3D graphics card with Shader Model 3.0 support (i.e. 8800 NVidia card or better, ATI HD3850 card or better)",
      "directX": "DirectX 9.0c",
      "storage": "15 GB of Hard Drive Space"
    },
    "requirementsSource": "Steam"
  },
  "just-cause-2": {
    "minimum": {
      "os": "Microsoft Windows Vista (Windows XP is unsupported)",
      "processor": "Dual-core CPU with SSE3 (Athlon 64 X2 4200 / Pentium D 3GHz)",
      "memory": "2GB System Memory",
      "storage": "10GB of free drive space",
      "graphics": "DX10 compatible graphics card with 256 MB of memory (Nvidia GeForce 8800 series/ ATI Radeon HD 2600 Pro)",
      "directX": "Microsoft DirectX 10"
    },
    "recommended": {
      "os": "Microsoft Windows Vista SP1 or Windows 7",
      "processor": "Intel Core 2 Duo 2.6 GHz or AMD Phenom X3 2.4GHz or equivalen",
      "memory": "3GB system Memory",
      "graphics": "DX10 compatible graphics card with 512 MB of memory (Nvidia GeForce GTS 250 series/ ATI Radeon HD 5750 series)",
      "directX": "Microsoft DirectX 10.1"
    },
    "requirementsSource": "Steam"
  },
  "just-cause-3": {
    "minimum": {
      "os": "Vista SP2 / Windows 7.1 SP1 / Windows 8.1 (64-bit Operating System Required)",
      "processor": "Intel Core i5-2500k, 3.3GHz / AMD Phenom II X6 1075T 3GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 (2GB) / AMD Radeon HD 7870 (2GB)",
      "storage": "54 GB available space"
    },
    "recommended": {
      "os": "Vista SP2 / Windows 7.1 SP1 / Windows 8.1 (64-bit Operating System Required)",
      "processor": "Intel Core i7-3770, 3.4 GHz / AMD FX-8350, 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 (3GB) / AMD R9 290 (4GB)",
      "storage": "54 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "just-cause-4": {
    "minimum": {
      "os": "Windows 7 SP1 with Platform Update for Windows 7 (64-bit versions only)",
      "processor": "Intel Core i5-2400 @ 3.1 GHz | AMD FX-6300 @ 3.5 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (2GB VRAM or better) | AMD R9 270 (2GB VRAM or better)",
      "directX": "Version 11",
      "storage": "59 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i7-4770 @ 3.4 GHz | AMD Ryzen 5 1600 @ 3.2 GHz or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 (6GB VRAM or better) | AMD Vega 56 (6GB VRAM or better)",
      "directX": "Version 11",
      "storage": "59 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hitman": {
    "minimum": {
      "os": "OS 64-bit Windows 7",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / Radeon HD 7870",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "OS 64-bit Windows 7 / 64-bit Windows 8 (8.1) or Windows 10",
      "processor": "Intel CPU Core i7 3770 3,4 GHz / AMD CPU AMD FX-8350 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 770 / AMD GPU Radeon R9 290",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hitman-2": {
    "minimum": {
      "os": "OS 64-bit Windows 7",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / Radeon HD 7870",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "OS 64-bit Windows 10",
      "processor": "Intel CPU Core i7 4790 4 GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 1070 / AMD GPU Radeon RX Vega 56 8GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hitman-3": {
    "minimum": {
      "os": "OS 64-bit Windows 10",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / Radeon HD 7870",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "OS 64-bit Windows 10",
      "processor": "Intel CPU Core i7 4790 4 GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 1070 / AMD GPU Radeon RX Vega 56 8GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hitman-world-of-assassination": {
    "minimum": {
      "os": "OS 64-bit Windows 10",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / Radeon HD 7870",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "OS 64-bit Windows 10",
      "processor": "Intel CPU Core i7 4790 4 GHz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 1070 / AMD GPU Radeon RX Vega 56 8GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sniper-elite-4": {
    "minimum": {
      "os": "64-bit Windows 7, 64-bit Windows 8.1 or 64-bit Windows 10",
      "processor": "Intel CPU Core i3-2100 or AMD equivalent",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon HD 7870 (2GB) or NVIDIA GeForce GTX 660 (2GB)"
    },
    "recommended": {
      "os": "64-bit Windows 7, 64-bit Windows 8.1 or 64-bit Windows 10",
      "processor": "Intel CPU Core i7-3770 or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 970 / AMD GPU Radeon RX 480"
    },
    "requirementsSource": "Steam"
  },
  "sniper-elite-5": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel CPU Core i3-8100 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "DirectX12 capable GPU with 4GB VRAM",
      "storage": "85 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel CPU Core i5-8400 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "DirectX12 capable GPU with 6GB VRAM",
      "storage": "85 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sniper-elite-3": {
    "minimum": {
      "os": "Microsoft Windows Vista (Service Pack 2) or Windows 7 (Service Pack 1) or Windows 8 or Windows 8.1. Windows XP is NOT supported.",
      "processor": "Dual-core CPU with SSE3 (Intel Pentium D 3GHz / AMD Athlon 64 X2 4200) or better",
      "memory": "2 GB RAM",
      "graphics": "Microsoft DirectX 10.0 compatible graphics card with 256 MB of memory (NVIDIA GeForce 8800 series / ATI Radeon HD 3870) or better",
      "directX": "Version 11",
      "storage": "18 GB available space",
      "additionalNotes": "Windows XP is NOT supported. Ensure graphics and audio drivers are up to date."
    },
    "requirementsSource": "Steam"
  },
  "sniper-ghost-warrior-contracts": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5 4460 / AMD FX 6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon HD 7870 (2GB VRAM)",
      "directX": "Version 10",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 / 10",
      "processor": "Intel Core i5 4690k / AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD Radeon RX 580x (4GB VRAM)",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sniper-ghost-warrior-contracts-2": {
    "minimum": {
      "os": "Operating system: Windows 8.1 / 10 (64-bit)",
      "processor": "Intel Core i5 7600 / AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia Geforce 970 / Radeon RX 580",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Operating system: Windows 8.1 / 10 (64-bit)",
      "processor": "Intel Core i7 7700 / AMD Ryzen 7 1700",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 or AMD Radeon 5600 XT",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "metal-gear-solid-v-the-phantom-pain": {
    "minimum": {
      "os": "Windows 7x64, Windows 8x64, Windows 10x64 (64-bit OS Required)",
      "processor": "Intel Core i5-4460 (3.40 GHz) or better; Quad-core or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 (2GB) or better (DirectX 11 card Required)",
      "directX": "Version 11",
      "storage": "28 GB available space"
    },
    "recommended": {
      "os": "Windows 7x64, Windows 8x64, Windows 10x64 (64-bit OS Required)",
      "processor": "Intel Core i7-4790 (3.60GHz) or better; Quad-core or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (DirectX 11 graphic card required)",
      "directX": "Version 11",
      "storage": "28 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "metal-gear-solid-v-ground-zeroes": {
    "minimum": {
      "os": "Windows Vista SP2 x64, Windows 7 x64, Windows 8 x64 (64-bit OS Required)",
      "processor": "Core i5-4460 (3.20GHz) or better *Quad-Core or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 (2GB) or better (DirectX 11 graphics card required)",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 7 x64, Windows 8 x64 (64-bit OS Required)",
      "processor": "Core i7-4790 (3.60GHz) or better *Quad-Core or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (DirectX 11 graphics card required)",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "metal-gear-solid-delta-snake-eater": {
    "minimum": {
      "os": "Windows 10, Windows 11 (64-bit OS required)",
      "processor": "Intel i5-8600 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "RTX 2060 Super (8GB)",
      "directX": "Version 12",
      "storage": "118 GB available space",
      "additionalNotes": "SSD Recommend"
    },
    "recommended": {
      "os": "Windows 10, Windows 11 (64-bit OS required)",
      "processor": "Intel i7-8700K or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "RTX 3080",
      "directX": "Version 12",
      "storage": "118 GB available space",
      "additionalNotes": "SSD Recommend"
    },
    "requirementsSource": "Steam"
  },
  "deathloop": {
    "minimum": {
      "os": "64 bit Windows 10 version 1909 or higher",
      "processor": "Intel Core i5-8400 @ 2.80GHz or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GTX 1060 (6GB) or AMD Radeon RX 580 (8GB)",
      "directX": "Version 12",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "64 bit Windows 10 version 1909 or higher",
      "processor": "Intel Core i7-9700K @ 3.60GHz or AMD Ryzen 7 2700X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2060 (6GB) or AMD Radeon RX 5700 (8GB)",
      "directX": "Version 12",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dishonored": {
    "minimum": {
      "os": "Windows Vista / Windows 7",
      "processor": "3.0 GHz dual core or better",
      "memory": "3 GB system RAM",
      "storage": "9 GB",
      "graphics": "DirectX 9 compatible with 512 MB video RAM or better (NVIDIA GeForce GTX 460 / ATI Radeon HD 5850)"
    },
    "recommended": {
      "os": "Windows Vista / Windows 7 (enhanced for 64-bit OS)",
      "processor": "2.4 GHz quad core or better (enhanced for multi-core processors)",
      "memory": "4 GB system RAM",
      "storage": "9 GB",
      "graphics": "DirectX 9 compatible with 768 MB video RAM or better (NVIDIA GeForce GTX 460 / ATI Radeon HD 5850)"
    },
    "requirementsSource": "Steam"
  },
  "dishonored-2": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit versions)",
      "processor": "Intel Core i5-2400/AMD FX-8320 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB/AMD Radeon HD 7970 3GB or better",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel Core i7-4770/AMD FX-8350 or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 6GB/AMD Radeon RX 480 8GB or better",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dishonored-death-of-the-outsider": {
    "minimum": {
      "os": "Windows 7/8/10 (64 bit version)",
      "processor": "Intel i5-2400 (4 core)/AMD FX-8320 (8 core)",
      "memory": "8 GB RAM",
      "graphics": "NVidia GTX 660 2GB/AMD Radeon 7970 3GB",
      "storage": "32 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit version)",
      "processor": "Intel i7-4770 (4 core)/AMD FX-8350 (8 core)",
      "memory": "16 GB RAM",
      "graphics": "NVidia GTX 1060 6GB/ AMD Radeon RX 480 8GB",
      "storage": "32 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "prey": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit versions)",
      "processor": "Intel i5-2400, AMD FX-8320",
      "memory": "8 GB RAM",
      "graphics": "GTX 660 2GB, AMD Radeon 7850 2GB",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit versions)",
      "processor": "Intel i7-2600K, AMD FX-8350",
      "memory": "16 GB RAM",
      "graphics": "GTX 970 4GB, AMD R9 290 4GB",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "doom-3": {
    "minimum": {
      "os": "Windows vista/ Windows 7",
      "processor": "2.0 GHz dual core",
      "memory": "3 GB RAM",
      "graphics": "NVIDIA GeForce 9800 GT / ATI Radeon HD 5750, 512 MB video RAM",
      "storage": "11 GB"
    },
    "recommended": {
      "os": "Windows Vista-64/ Windows 7-64",
      "processor": "2.4 GHz dual core",
      "memory": "3 GB system RAM",
      "graphics": "NVIDIA GeForce GTX 260 / ATI Radeon HD 5850, 768 MB video RAM",
      "storage": "11 GB"
    },
    "requirementsSource": "Steam"
  },
  "doom-64": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-750",
      "memory": "8 GB RAM",
      "graphics": "R7 240 | GTX 660 | Intel HD 530"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2400 | AMD Phenom II X6 1075T 3.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "GTX 780 | R9 290X"
    },
    "requirementsSource": "Steam"
  },
  "quake-champions": {
    "minimum": {
      "os": "Windows 10 and later",
      "processor": "Intel Core i5-750 / AMD Phenom II X4-810",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GT 730 2 GB / AMD R7 240 2 GB / Intel HD 530",
      "directX": "Version 11",
      "storage": "35 GB available space"
    },
    "recommended": {
      "os": "Windows 10 and later",
      "processor": "Intel Core i7-7700K / AMD Ryzen 5 PRO 3350GE",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1080 8 GB / AMD Radeon RX 5700 8 GB",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "NVME SSD storage recommended"
    },
    "requirementsSource": "Steam"
  },
  "wolfenstein-the-old-blood": {
    "minimum": {
      "os": "64-bit Windows 7/Windows 8",
      "processor": "Intel Core i5-2500 @ 3.3 GHz / AMD FX-8320 @ 3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 / AMD Radeon HD 6870 (1GB VRAM)",
      "storage": "38 GB available space"
    },
    "recommended": {
      "os": "64-Bit Windows 7/Windows 8",
      "processor": "Intel Core i7 / AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / AMD Radeon R9 280 (3GB or more VRAM)",
      "storage": "38 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wolfenstein-the-new-colossus": {
    "minimum": {
      "os": "Win7, 8.1, or 10 (64-Bit versions)",
      "processor": "AMD FX-8350/Ryzen 5 1400 or Intel Core i5-3570/i7-3770",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 770 4GB/AMD Radeon R9 290 4GB or better",
      "storage": "55 GB available space"
    },
    "recommended": {
      "os": "Win7, 8.1, or 10 64-Bit",
      "processor": "AMD FX-9370/Ryzen 5 1600X or Intel Core i7-4770",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB/AMD Radeon RX 470 4GB or better",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wolfenstein-youngblood": {
    "minimum": {
      "os": "Win7, 8.1, or 10 (64-Bit versions)",
      "processor": "AMD FX-8350/Ryzen 5 1400 or Intel Core i5-3570/i7-3770",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 770 4GB (Current available GPU GTX1650) or AMD equivalent",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Win7, 8.1, or 10 64-Bit",
      "processor": "AMD FX-9370/Ryzen 5 1600X or Intel Core i7-4770",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB (Current available GPU RTX2060) or AMD equivalent",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "rage": {
    "minimum": {
      "os": "Win XP SP3, Vista, Win 7",
      "processor": "Intel Core 2 Duo or Equivalent AMD",
      "memory": "2GB",
      "storage": "25GB",
      "graphics": "GeForce 8800, Radeon HD 4200"
    },
    "recommended": {
      "os": "Win XP SP3, Vista, Win 7",
      "processor": "Intel Core 2 Quad or Equivalent AMD",
      "memory": "4GB",
      "storage": "25GB",
      "graphics": "GeForce 9800 GTX, Radeon HD 5550"
    },
    "requirementsSource": "Steam"
  },
  "rage-2": {
    "minimum": {
      "os": "Win7, 8.1, or 10 (64-Bit versions)",
      "processor": "Intel Core i5-3570 or AMD Ryzen 3 1300X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 780 3GB or AMD R9 280 3GB",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Win7, 8.1, or 10 (64-Bit versions)",
      "processor": "Intel Core i7-4770 or AMD Ryzen 5 1600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1070 8GB or AMD Vega 56 8GB",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "crysis-remastered": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel(R) Core(TM) i5-3450 / AMD Ryzen 3",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 TI /AMD Radeon 470",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit latest update",
      "processor": "Intel(R) Core(TM) i5-7600k or higher / AMD Ryzen 5 or higher",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 TI / AMD Radeon Vega 56",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "crysis-2-remastered": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel(R) Core(TM) i5-3470",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060",
      "directX": "Version 11",
      "storage": "54 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit latest update",
      "processor": "Intel(R) Core(TM) i5-8600 or higher",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 TI",
      "directX": "Version 11",
      "storage": "54 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "crysis-3-remastered": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel(R) Core(TM) i5-3470",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060",
      "directX": "Version 11",
      "storage": "18 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit latest update",
      "processor": "Intel(R) Core(TM) i5-8600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 TI",
      "directX": "Version 11",
      "storage": "18 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "far-cry-3-blood-dragon": {
    "minimum": {
      "os": "Windows XP (SP3) / Windows Vista (SP2) / Windows 10 (64-bit versions only)",
      "processor": "2.66 GHz Intel Core2 Duo E6700 or 3.00 GHz AMD Athlon 64 X2 6000+",
      "memory": "2 GB",
      "graphics": "512 MB DirectX 9.0c–compliant",
      "directX": "DirectX 9.0c",
      "storage": "3 GB HD space"
    },
    "recommended": {
      "os": "Windows XP (SP3) / Windows Vista (SP2) / Windows 10 (64-bit versions only)",
      "processor": "2.93 GHz Intel Core i3-530 or 3.10 GHz AMD Phenom II X2 550 or better",
      "memory": "4 GB",
      "graphics": "1024 MB DirectX 11–complaint or higher",
      "directX": "DirectX 11",
      "storage": "3 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "borderlands": {
    "minimum": {
      "os": "Windows XP/Vista",
      "processor": "2.4 Ghz or equivalent processor with SSE2 support",
      "memory": "1GB System RAM (2GB recommended with Vista)",
      "graphics": "256mb video ram or better (GeForce 7 series or higher/Radeon HD3000 series or higher)",
      "storage": "8 GB or more free space"
    },
    "requirementsSource": "Steam"
  },
  "borderlands-2": {
    "minimum": {
      "os": "Windows XP SP3",
      "processor": "2.4 GHz Dual Core Processor",
      "memory": "2 GB(XP)/ 2 GB(Vista)",
      "storage": "13 GB free",
      "graphics": "NVIDIA GeForce 8500 /ATI Radeon HD 2600"
    },
    "recommended": {
      "os": "Windows XP SP3/Vista/Win 7",
      "processor": "2.3 GHz Quad Core processor",
      "memory": "2 GB",
      "storage": "20 GB free",
      "graphics": "NVIDIA GeForce GTX 560 / ATI Radeon HD 5850"
    },
    "requirementsSource": "Steam"
  },
  "borderlands-3": {
    "minimum": {
      "os": "Windows 7/10 (latest service pack)",
      "processor": "AMD FX-8350 or Intel i5-3570",
      "memory": "6 GB RAM",
      "graphics": "AMD Radeon HD 7970 or NVIDIA GeForce GTX 680 2 GB",
      "directX": "Version 11",
      "storage": "75 GB available space"
    },
    "recommended": {
      "os": "Windows 7/10 (latest service pack)",
      "processor": "AMD Ryzen 5 2600 (Intel i7-4770)",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 590 or NVIDIA GeForce GTX 1060 6GB",
      "directX": "Version 12",
      "storage": "75 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "borderlands-4": {
    "minimum": {
      "os": "Windows 10 / Windows 11",
      "processor": "Intel Core i7-9700 / AMD Ryzen 7 2700X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 / AMD Radeon RX 5700 XT / Intel Arc A580",
      "storage": "100 GB available space",
      "additionalNotes": "Requires a 64-bit processor and operating system. Requires 8 CPU Cores for processor. Requires 8 GB VRAM for graphics. SSD storage required"
    },
    "recommended": {
      "os": "Windows 10 / Windows 11",
      "processor": "Intel Core i7-12700 / AMD Ryzen 7 5800X",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3080 / AMD Radeon RX 6800 XT / Intel Arc B580",
      "storage": "100 GB available space",
      "additionalNotes": "Requires a 64-bit processor and operating system. SSD storage required"
    },
    "requirementsSource": "Steam"
  },
  "tiny-tinas-wonderlands": {
    "minimum": {
      "os": "Windows 10 (latest service pack)",
      "processor": "AMD FX-8350 (Intel i5-3570)",
      "memory": "6 GB RAM",
      "graphics": "AMD Radeon RX470 (NVIDIA GeForce GTX 960 4GB)",
      "storage": "75 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (latest service pack)",
      "processor": "AMD Ryzen 5 2600 (Intel i7-4770)",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 590 8GB (NVIDIA GeForce GTX 1060 6GB)",
      "storage": "75 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tiny-tinas-assault-on-dragon-keep": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel i3 530 @2.93 GHz/AMD Phenom II X4 805 @2.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "Nvidia Geforce GTX 780 @3GB/AMD Radeon HD 7970 @3GB",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-outer-worlds": {
    "minimum": {
      "os": "Windows 7 (SP1) 64bit",
      "processor": "Intel Core i3-3225 or AMD Phenom II X6 1100T",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTX 650 Ti or AMD HD 7850",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7-7700K or Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 6GB or Radeon RX 470",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-outer-worlds-2": {
    "minimum": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 2600 / Intel i5-8400",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 5700 / Nvidia GTX 1070 / Intel Arc A580",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD required. Performance scales with higher-end systems."
    },
    "recommended": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 5600X / Intel Core i7-10700K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6800 XT / Nvidia RTX 3080",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD required. Performance scales with higher-end systems."
    },
    "requirementsSource": "Steam"
  },
  "bioshock-remastered": {
    "minimum": {
      "os": "Windows 7 Service Pack 1 64-bit. Platform Update for Windows 7 SP1 and Windows Server 2008 R2 SP1",
      "processor": "Intel E6750 Core 2 Duo 2.66 GHz / AMD Athlon X2 2.7 GHZ",
      "memory": "4 GB RAM",
      "graphics": "2GB AMD Radeon HD 7770 / 2GB NVIDIA GeForce GTX 670",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Other Requirements: Software installations required including DirectX and Microsoft Visual C++ 2010 & 2012 Redistributable Package. Some system components such as mobile chipsets, integrated, and AGP graphics cards may be incompatible. Unlisted specifications may not be supported by publisher."
    },
    "recommended": {
      "os": "Windows 7 Service Pack 1 64-bit. Platform Update for Windows 7 SP1 and Windows Server 2008 R2 SP1",
      "processor": "3GHz Quad-Core",
      "memory": "8 GB RAM",
      "graphics": "2GB ATI Radeon HD 7970, 2GB NVIDIA GeForce GTX 770 or better",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "bioshock-2-remastered": {
    "minimum": {
      "os": "Windows 7 Service Pack 1 64-bit. Platform Update for Windows 7 SP1 and Windows Server 2008 R2 SP1",
      "processor": "Intel E6750 Core 2 Duo 2.66 GHz / AMD Athlon X2 2.7 GHZ",
      "memory": "4 GB RAM",
      "graphics": "2GB AMD Radeon HD 7770 / 2GB NVIDIA GeForce GTX 670",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Software installations required including DirectX and Microsoft Visual C++ 2010 & 2012 Redistributable Package. Some system components such as mobile chipsets, integrated, and AGP graphics cards may be incompatible. Unlisted specifications may not be supported by publisher."
    },
    "recommended": {
      "os": "Windows 7 Service Pack 1 64-bit. Platform Update for Windows 7 SP1 and Windows Server 2008 R2 SP1",
      "processor": "3GHz Quad-Core",
      "memory": "8 GB RAM",
      "graphics": "2GB ATI Radeon HD 7970, 2GB NVIDIA GeForce GTX 770 or better",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "bioshock-infinite": {
    "minimum": {
      "os": "Windows Vista Service Pack 2 32-bit",
      "processor": "Intel Core 2 DUO 2.4 GHz / AMD Athlon X2 2.7 GHz",
      "memory": "2GB",
      "storage": "20 GB free",
      "graphics": "512 MB"
    },
    "recommended": {
      "os": "Windows 7 Service Pack 1 64-bit",
      "processor": "Quad Core Processor",
      "memory": "4GB",
      "storage": "30 GB free",
      "graphics": "1024 MB"
    },
    "requirementsSource": "Steam"
  },
  "system-shock": {
    "minimum": {
      "os": "Windows 7/8.1/10 (64-bit only)",
      "processor": "Intel Core i5-2400/AMD FX-8320 or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 670 2GB/AMD Radeon HD 7870 2GB or better",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8.1/10 (64-bit only)",
      "processor": "Intel Core i7-3770/AMD FX-8350 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 4GB/AMD Radeon R9 290 4GB or better",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "system-shock-2": {
    "minimum": {
      "os": "Windows 7 (64-bit required)",
      "processor": "Intel or AMD Dual-Core at 2.0 GHz",
      "memory": "2 GB RAM",
      "graphics": "GPU with DirectX 11 or Vulkan 1.1 support",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit required)",
      "processor": "Intel Core i5-2300 2.8 GHz/AMD Phenom II X4 945 3.0 GHz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "GPU with DirectX 11 or Vulkan 1.1 support",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "deus-ex-human-revolution": {
    "minimum": {
      "os": "Windows XP, Windows Vista, Windows 7 or Windows 8",
      "processor": "2 GHz dual core",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8000 series or ATI Radeon HD 2000 series or better",
      "directX": "Version 9.0c",
      "storage": "17 GB available space"
    },
    "recommended": {
      "os": "Windows 7 or Windows 8",
      "processor": "AMD Phenom II X4 or Intel Core 2 Quad or better",
      "memory": "2 GB RAM",
      "graphics": "AMD Radeon HD 5850",
      "directX": "Version 9.0c",
      "storage": "17 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "deus-ex-mankind-divided": {
    "minimum": {
      "os": "Windows 7.1SP1 or above (64-bit Operating System Required)",
      "processor": "Intel Core i3-2100 or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon HD 7870 (2GB) or NVIDIA GeForce GTX 660 (2GB)",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7-3770K or AMD FX 8350 Wraith",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 480 - 1920 x 1080 or NVIDIA GTX 970 - 1920 x 1080",
      "storage": "55 GB available space",
      "additionalNotes": "55GB HD space includes DLC"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-0": {
    "minimum": {
      "os": "Windows10",
      "processor": "Intel Core 2 Duo 2.4 GHz, or better",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce GTX260, or better",
      "directX": "Version 9.0c",
      "storage": "13 GB available space",
      "additionalNotes": "Supports Keyboard +Mouse. Genuine Xbox 360 PC compatible controller recommended."
    },
    "recommended": {
      "os": "Windows10 / Windows11",
      "processor": "Intel Core 2 Quad 2.7 GHz / Intel Core i7-9700 3.0GHz, or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 / NVIDIA GeForce RTX 3060, or better",
      "directX": "Version 9.0c",
      "storage": "13 GB available space",
      "additionalNotes": "Supports Keyboard +Mouse. Genuine Xbox 360 PC compatible controller recommended."
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-1": {
    "minimum": {
      "os": "Windows10",
      "processor": "Intel Core 2 Duo 2.4 GHz, AMD Athlon X2 2.8 GHz, or better",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce GTX260, ATI Radeon HD 6790, or better Monitor Resolution: 1024×768 or higher",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "Controller: Supports Keyboard +Mouse. Genuine Xbox 360 PC compatible controller or comparable XInput-based gamepad recommended. Note: Some high end integrated graphics chips and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "recommended": {
      "os": "Windows10 / Windows11",
      "processor": "Intel Core 2 Quad 2.7 GHz, AMD Phenom II X4 3.0 GHz or better / 11th Gen Intel(R) Core(TM) i9-11900 @ 2.50GHz (16 CPUs), ~2.5GHz,AMD Ryzen 7 2700X Eight-Core Processor (16 CPUs), ~3.7GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560, ATI Radeon HD 6950, or better Monitor Resolution: 1280×720 or higher / NVIDIA GeForce RTX 2080 SUPER,AMD Radeon RX 6800",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "Controller: Supports Keyboard +Mouse. Genuine Xbox 360 PC compatible controller or comparable XInput-based gamepad recommended. Note: Some high end integrated graphics chips and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-resistance": {
    "minimum": {
      "os": "WINDOWS 7, 8.1, 10 (64-BIT Required)",
      "processor": "Intel Core i5-4460 or AMD FX-6300 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon R7 260x with 2GB Video RAM",
      "directX": "Version 11",
      "storage": "45 GB available space",
      "additionalNotes": "Anticipated performance at these specifications is 1080p/30FPS for Resident Evil 3 and 720p/30FPS for Resident Evil Resistance. If you don't have enough graphics memory to run the game at your selected texture quality, you must go to Options > Graphics and lower the texture quality or shadow quality, or decrease the resolution. An internet connection is required for product activation. In addition, an internet connection is required at all times when playing Resident Evil Resistance. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "recommended": {
      "os": "WINDOWS 10 (64-BIT Required) / Windows 11",
      "processor": "Intel Core i7-3770 or AMD FX-9590 or better / Intel(R) Core(TM) i7-9700, AMD Ryzen 7 7800X3D or higher",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480 with 3GB VRAM / NVIDIA GeForce RTX 2070 SUPER, MD Radeon RX 7900 XT or higher",
      "directX": "Version 12",
      "storage": "45 GB available space",
      "additionalNotes": "Anticipated performance at these specifications is 1080p/60FPS. An internet connection is required for product activation. In addition, an internet connection is required at all times when playing Resident Evil Resistance. (Network connectivity uses Steam developed by Valve Corporation.) *For Windows 11, we have confirmed the specified equipment/combinations, and these are some of the examples."
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-re-verse": {
    "minimum": {
      "os": "Windows 10 (64 bit)",
      "processor": "AMD Ryzen 3 1200 ／ Intel Core i5-7500",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560 with 4GB VRAM ／ NVIDIA GeForce GTX 1050 Ti with 4GB VRAM",
      "directX": "Version 12"
    },
    "recommended": {
      "os": "Windows 10 (64 bit)",
      "processor": "AMD Ryzen 5 3600 ／ Intel Core i7 8700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 ／ NVIDIA GeForce GTX 1070",
      "directX": "Version 12"
    },
    "requirementsSource": "Steam"
  },
  "resident-evil-4-chainsaw-demo": {
    "minimum": {
      "os": "Windows 10 (64 bit)",
      "processor": "AMD Ryzen 3 1200 ／ Intel Core i5-7500",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 560 with 4GB VRAM ／ NVIDIA GeForce GTX 1050 Ti with 4GB VRAM",
      "directX": "Version 12",
      "additionalNotes": "Estimated performance (when set to Prioritize Performance): 1080p/45fps. ・Framerate might drop in graphics-intensive scenes. ・AMD Radeon RX 6700 XT or NVIDIA GeForce RTX 2060 required to support ray tracing."
    },
    "recommended": {
      "os": "Windows 10 (64 bit)/Windows 11 (64 bit)",
      "processor": "AMD Ryzen 5 3600 ／ Intel Core i7 8700",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700 ／ NVIDIA GeForce GTX 1070",
      "directX": "Version 12",
      "additionalNotes": "Estimated performance: 1080p/60fps ・Framerate might drop in graphics-intensive scenes. ・AMD Radeon RX 6700 XT or NVIDIA GeForce RTX 2070 required to support ray tracing."
    },
    "requirementsSource": "Steam"
  },
  "the-evil-within": {
    "minimum": {
      "os": "64-bit Windows 7 SP1/Windows 8.1",
      "processor": "i7 or an equivalent with four plus core processor",
      "memory": "4 GB RAM",
      "graphics": "GTX 460 or equivalent 1 GB VRAM card",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "It’s worth noting that the 50 GB of space required is for the PC install. When the installation is complete, the game will take up ~41 GB of HDD space"
    },
    "recommended": {
      "os": "64-bit Windows 7 SP1/Windows 8.1",
      "processor": "i7 with four plus cores",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 670 or equivalent with 4GBs of VRAM",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "It’s worth noting that the 50 GB of space required is for the PC install. When the installation is complete, the game will take up ~41 GB of HDD space"
    },
    "requirementsSource": "Steam"
  },
  "the-evil-within-2": {
    "minimum": {
      "os": "Windows 7/8.1/10 (64-bit versions)",
      "processor": "Intel Core i5-2400 / AMD FX-8320 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB / AMD HD 7970 3GB or better",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8.1/10 (64-bit versions)",
      "processor": "Intel Core i7-4770 / AMD Ryzen 5 1600X or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 6GB / AMD RX 480 8GB or better",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "amnesia-the-bunker": {
    "minimum": {
      "os": "Windows 7 / 8 / 10, 64-bits",
      "processor": "Core i3 / AMD FX 2.4Ghz",
      "memory": "4 GB RAM",
      "graphics": "OpenGL 4.0, Nvidia GTX 460 / AMD Radeon HD 5750 / Intel HD 630",
      "storage": "35 GB available space"
    },
    "recommended": {
      "os": "Windows 7 / 8 / 10, 64-bits",
      "processor": "Core i5 / Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "OpenGL 4.3, Nvidia GTX 970 / AMD Radeon RX 5600 XT / Intel Xe-HPG",
      "storage": "35 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "amnesia-a-machine-for-pigs": {
    "minimum": {
      "os": "Windows Vista",
      "processor": "High-range Intel Core i3 / AMD A6 CPU or equivalent.",
      "memory": "2 GB RAM",
      "graphics": "Mid-range NVIDIA GeForce 200 / AMD Radeon HD 5000. Integrated Intel HD Graphics should work but is not supported; problems are generally solved with a driver update.",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "High-range Intel Core i5 / AMD FX CPU or equivalent.",
      "memory": "4 GB RAM",
      "graphics": "High-range NVIDIA GeForce 400 / AMD Radeon HD 6000. Integrated Intel HD Graphics should work but is not supported; problems are generally solved with a driver update.",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "layers-of-fear": {
    "minimum": {
      "os": "Win 10 with support for DirectX 12 Agility SDK",
      "processor": "Intel Core i5 4690/ AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 3GB/ AMD RX 580 4GB",
      "directX": "Version 12",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Win 10 with support for DirectX 12 Agility SDK",
      "processor": "Intel Core i7 8700K/ AMD Ryzen 5 3600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GTX 1070 8GB",
      "directX": "Version 12",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "layers-of-fear-2": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5-3470 (3.2 GHz) / AMD A8-7600 (3.1 GHz)",
      "memory": "5 GB RAM",
      "graphics": "GeForce GTX 750 Ti / AMD Radeon R7 265",
      "directX": "Version 11",
      "storage": "14 GB available space",
      "additionalNotes": "Requires a 64-bit processor and operating system"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-6500 (3.2 GHz) / AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1070 / AMD Radeon RX 590",
      "directX": "Version 11",
      "storage": "14 GB available space",
      "additionalNotes": "Requires a 64-bit processor and operating system"
    },
    "requirementsSource": "Steam"
  },
  "visage": {
    "minimum": {
      "os": "WINDOWS 7, 8, 8.1, 10",
      "processor": "Intel Core i3 or AMD Ryzen 3",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 950 or AMD Radeon R7 370",
      "directX": "Version 10",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "WINDOWS 7, 8, 8.1, 10",
      "processor": "Intel Core i5 or AMD Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480",
      "directX": "Version 12",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "madison": {
    "minimum": {
      "os": "WINDOWS 7, 8, 8.1, 10, 11",
      "processor": "Intel Core i3 or AMD Ryzen 3",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 950 or AMD Radeon R7 370",
      "directX": "Version 10",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5 or AMD Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "martha-is-dead": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5 or equivalent AMD",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 670 or AMD R9 270X",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Game installed on SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7 or equivalent AMD",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 or AMD RX 5500",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "Game installed on SSD Recommended"
    },
    "requirementsSource": "Steam"
  },
  "scp-secret-laboratory": {
    "minimum": {
      "os": "Windows 10 21H1+/11, x64",
      "processor": "Intel I5 6600 or equivalent, 4 threads, x86-64-v2 or higher",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 1050 Ti or equivalent, 4GB VRAM, Intel Integrated Graphics not supported",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "DirectX 12/Vulkan optionally supported"
    },
    "recommended": {
      "os": "Windows 10 21H1+/11, x64",
      "processor": "Intel I7 6700 or equivalent, 8 threads, x86-64-v2 or higher",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA RTX 3060 or equivalent, 8GB VRAM, Intel Integrated Graphics not supported",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "DirectX 12/Vulkan optionally supported"
    },
    "requirementsSource": "Steam"
  },
  "devour": {
    "minimum": {
      "os": "Windows 10 - 64 bit",
      "processor": "Intel i5 or new-gen i3 / AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 / AMD Radeon R9 290",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64 bit",
      "processor": "Intel i7 or AMD equivalent (AMD FX 9500+ Series)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 970 / AMD Radeon R9 290 or greater",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "content-warning": {
    "minimum": {
      "os": "Win 10",
      "processor": "Intel Core i5 @ 2.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 ti or AMD R9 380",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "Only runs on 64 bit systems"
    },
    "recommended": {
      "os": "Win 11",
      "processor": "Intel Core i5 @ 3.0 GHz or AMD Ryzen 5 or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD RX 470 or equivalent",
      "directX": "Version 12",
      "storage": "6 GB available space",
      "additionalNotes": "Only runs on 64 bit systems"
    },
    "requirementsSource": "Steam"
  },
  "lethal-company": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-7400 CPU @ 3.00GHz ; Shader Model 5",
      "graphics": "NVIDIA GForce GTX 1050",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-dark-pictures-anthology-man-of-medan": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i5-3470 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5- 8400 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 11",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "the-dark-pictures-anthology-little-hope": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-3470 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon HD 8570",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5- 8400 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "the-dark-pictures-anthology-house-of-ashes": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-4690K or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 960, 4 GB or AMD Radeon R9 380, 4 GB",
      "directX": "Version 11",
      "storage": "65 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce 2060 6 GB or AMD Radeon RX Vega 56, 8 GB",
      "directX": "Version 11",
      "storage": "65 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "the-dark-pictures-anthology-the-devil-in-me": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-4690K or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 960, 4 GB or AMD Radeon R9 380, 4 GB",
      "directX": "Version 11",
      "storage": "65 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce 2060 6 GB or AMD Radeon RX Vega 56, 8 GB",
      "directX": "Version 11",
      "storage": "65 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "a-plague-tale-innocence": {
    "minimum": {
      "os": "Windows 7/8/10 (64 bits)",
      "processor": "Intel Core i3-2120 (3.3 GHz)/AMD FX-4100 X4 (3.6 GHz)",
      "memory": "8 GB RAM",
      "graphics": "2 GB, GeForce GTX 660/Radeon HD 7870",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64 bits)",
      "processor": "Intel Core i5-4690 (3.5 GHz)/AMD FX-8300 (3.3 GHz)",
      "memory": "16 GB RAM",
      "graphics": "4 GB, GeForce GTX 970/Radeon RX 480",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "a-plague-tale-requiem": {
    "minimum": {
      "os": "Windows 10 (20H1 64 bits)",
      "processor": "Intel Core i5-4690K (3.5 GHz)/AMD FX-8300 (3.3 GHz)",
      "memory": "16 GB RAM",
      "graphics": "4 GB, GeForce GTX 970/Radeon RX 590",
      "directX": "Version 12",
      "storage": "55 GB available space",
      "additionalNotes": "30 FPS, 1920x1080 in low. DirectX 12 Feature Level 12 and Shader Model 6.0 are needed."
    },
    "recommended": {
      "os": "Windows 10 (20H1 64 bits)",
      "processor": "Intel Core i7-8700K (3.7 GHz) / AMD Ryzen 5 3600 (3.6 GHz)",
      "memory": "16 GB RAM",
      "graphics": "8 GB, GeForce RTX 3070/Radeon RX 6800 XT",
      "directX": "Version 12",
      "storage": "55 GB available space",
      "additionalNotes": "60 FPS, 1920x1080 in ultra. SSD storage is recommended."
    },
    "requirementsSource": "Steam"
  },
  "control-ultimate-edition": {
    "minimum": {
      "os": "Windows 7, 64-bit",
      "processor": "Intel Core i5-4690 / AMD FX 4350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 280X",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "Additional Features: Widescreen support 21:9 / Remappable controls / Uncapped frame-rate / G-Sync / Freesync support"
    },
    "recommended": {
      "os": "Windows 10, 64-bit",
      "processor": "Intel Core i5-7600K / AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660/1060 / AMD Radeon RX 580 AMD | For Ray Tracing: GeForce RTX 2060",
      "directX": "Version 12",
      "storage": "42 GB available space",
      "additionalNotes": "Additional Features: Widescreen support 21:9 / Remappable controls / Uncapped frame-rate / G-Sync / Freesync support"
    },
    "requirementsSource": "Steam"
  },
  "alan-wake-2": {
    "minimum": {
      "os": "Windows 10/11 64-bit",
      "processor": "Intel i5-7600K or AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070 or Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "90 GB available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "Windows 10/11 64-bit",
      "processor": "Ryzen 7 3700X or Intel equivalent",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 3070 or Radeon RX 6700 XT",
      "directX": "Version 12",
      "storage": "90 GB available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Official publisher"
  },
  "quantum-break": {
    "minimum": {
      "os": "Windows 7 - 64 bit",
      "processor": "Intel Core i5-4460, 2.70GHz or AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon R7 260x",
      "directX": "Version 11",
      "storage": "68 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64 bit",
      "processor": "Intel Core i5 4690, 3.9GHz or AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD Radeon R9 390",
      "directX": "Version 11",
      "storage": "68 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tomb-raider": {
    "minimum": {
      "os": "Windows XP Service Pack 3, Windows Vista,7,8 (32bit/64bit)",
      "processor": "Dual core CPU: AMD Athlon64 X2 2.1 Ghz (4050+), Intel Core2 Duo 1.86 Ghz (E6300)",
      "memory": "1GB Memory (2GB on Vista)",
      "graphics": "DirectX 9 graphics card with 512Mb Video RAM: AMD Radeon HD 2600 XT, nVidia 8600",
      "directX": "9.0c",
      "storage": "12 GB HD space"
    },
    "recommended": {
      "os": "Windows Vista, Windows 7 or Windows 8",
      "processor": "Quad core CPU: AMD Phenom II X4 955, Intel Core i5-750",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 graphics card with 1GB Video RAM: AMD Radeon HD 5870, nVidia GTX 480",
      "directX": "11",
      "storage": "12 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "rise-of-the-tomb-raider": {
    "minimum": {
      "os": "Windows 7 64bit",
      "processor": "Intel Core i3-2100 or AMD equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GTX 650 2GB or AMD HD7770 2GB",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i7-3770K",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 980Ti 2560x1440 or NVIDIA GTX 970 1920x1080",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "shadow-of-the-tomb-raider": {
    "minimum": {
      "os": "Windows 7 64 bit",
      "processor": "i3-3220 INTEL or AMD Equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 660/GTX 1050 or AMD Radeon HD 7770",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7 4770K, 3.40 Ghz or AMD Ryzen 5 1600, 3.20 Ghz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or AMD Radeon RX 480, 8GB",
      "directX": "Version 12",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tomb-raider-i-iii-remastered": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "Intel i3 3240 or AMD FX 4100",
      "memory": "4 GB RAM",
      "graphics": "NVIDA GT730 or AMD R7 240",
      "directX": "Version 12",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tomb-raider-iv-vi-remastered": {
    "minimum": {
      "os": "Windows 10+",
      "processor": "Intel i3 / AMD FX-4100",
      "memory": "4 GB RAM",
      "graphics": "GeForce GT 620 1gb / Radeon HD 8670D"
    },
    "recommended": {
      "os": "Windows 10+",
      "processor": "Intel i7 / AMD Ryzen 7 5800",
      "memory": "16 GB RAM",
      "graphics": "NVIDA RTX 2080 / Radeon RX 6750"
    },
    "requirementsSource": "Steam"
  },
  "indiana-jones-and-the-great-circle": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-10700K @ 3.8 GHz or better or AMD Ryzen 5 3600 @ 3.6 GHz or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 SUPER 8 GB or AMD Radeon RX 6600 8 GB or Intel Arc A580",
      "storage": "120 GB available space",
      "additionalNotes": "SSD required; GPU Hardware Ray Tracing Required; Graphic Preset: Low / Resolution: 1080p (Native) / Target FPS: 60"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-12700K @ 3.6 GHz or better or AMD Ryzen 7 7700 @ 3.8 GHz or better",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3080Ti 12 GB or AMD Radeon RX 7700XT 12 GB",
      "storage": "120 GB available space",
      "additionalNotes": "SSD required; GPU Hardware Ray Tracing Required; Graphic Preset: High / Resolution: 1440p (Native) / Target FPS: 60"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia-the-lost-crown": {
    "minimum": {
      "os": "Windows 10 (64 bit only)",
      "processor": "Intel Core i5-4460 3.4 GHz, AMD Ryzen3 1200 3.1 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 950 (2GB VRAM) or AMD Radeon RX 5500 XT (4GB VRAM)",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit only)",
      "processor": "Intel Core i7-6700 3.4 GHz, AMD Ryzen5 1600 3.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 (4GB VRAM) or AMD Radeon RX 5500 XT (4GB VRAM)",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia-the-sands-of-time": {
    "minimum": {
      "processor": "800 MHz Pentium III or AMD Athlon",
      "graphics": "64 MB GeForce 3 or higher, or ATI Radeon 8500 or higher, Matrox Parhelia. (GeForce4 MX not supported)",
      "directX": "DirectX version 9.0c or higher",
      "storage": "1.5 GB available hard disk space"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia-warrior-within": {
    "minimum": {
      "processor": "1 GHz Pentium III, AMD Athlon, or equivalent",
      "memory": "256 MB (512 MB recommended)",
      "graphics": "NVIDIA GeForce 3 or higher, ATI Radeon 7500 or higher, Intel 915G (NVIDIA GeForce 4 or ATI Radeon 9500, or higher recommended)*",
      "directX": "DirectX 9.0c",
      "storage": "1.5 GB available space for minimum installation, 2.2 GB available space for full installation"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia-the-two-thrones": {
    "minimum": {
      "processor": "1.0 GHz AMD Athlon or Intel Pentium III (1.5 GHz Pentium IV or AMD Athlon recommended)",
      "memory": "256 MB (512 MB recommended)",
      "graphics": "32 MB DirectX 9.0c compliant (128 MB recommended) (see supported list*)",
      "directX": "DirectX 9.0c",
      "storage": "1.5 GB"
    },
    "requirementsSource": "Steam"
  },
  "ninja-gaiden-master-collection": {
    "minimum": {
      "os": "Windows 10, 64bit",
      "processor": "Intel Core i3 4130 or over",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 VRAM 4GB or over, AMD R7 370 VRAM 4GB or over",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Resolution & Frame rate: 1920 x 1080, 60fps This game does not support playing by using a Direct input device."
    },
    "recommended": {
      "os": "Windows 10, 64bit",
      "processor": "Intel Core i5 4460 or over, AMD Ryzen5 1400 or over",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 VRAM 6GB or over, AMD RX 580 VRAM 8GB or over",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Resolution & Frame rate: 3840 x 2160, 60fps This game does not support playing by using a Direct input device."
    },
    "requirementsSource": "Steam"
  },
  "devil-may-cry-5": {
    "minimum": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i5-4460, AMD FX-6300, or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon R7 260x with 2GB Video RAM, or better",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Xinput support Controllers recommended *Internet connection required for game activation. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "recommended": {
      "os": "WINDOWS 10 (64-BIT Required)",
      "processor": "Intel Core i7-3770, AMD FX-9590, or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 with 6GB VRAM, AMD Radeon RX 480 with 8GB VRAM, or better",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Xinput support Controllers recommended *Internet connection required for game activation. (Network connectivity uses Steam developed by Valve Corporation.)"
    },
    "requirementsSource": "Steam"
  },
  "devil-may-cry-4-special-edition": {
    "minimum": {
      "os": "Windows 7, Windows 8.1",
      "processor": "Intel(R) Core(TM) 2 Duo 2.4GHz, AMD Athlon(TM) X2 2.8 GHz",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA(R) GeForce(R) 8800 GTS, AMD Radeon(TM) HD 3850 with 512MB RAM or better",
      "directX": "Version 10",
      "storage": "27 GB available space",
      "additionalNotes": "Some high end integrated graphics and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "recommended": {
      "os": "Windows 7, Windows 8.1 / Windows 11",
      "processor": "Intel(R) Core(TM) i3 3.0GHz, AMD FX-4100 3.6 GHz / Intel(R) Core(TM) i3-8350K, AMD Ryzen 7 2700",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA(R) GeForce(R) GTX 570, AMD Radeon(TM) HD 7790 / NVIDIA GeForce RTX 4060 Ti, Radeon RX Vega",
      "directX": "Version 12",
      "storage": "27 GB available space",
      "additionalNotes": "Some high end integrated graphics and modern gaming laptops with a discrete GPU may work but have not been tested, nor are they officially supported by Capcom."
    },
    "requirementsSource": "Steam"
  },
  "devil-may-cry-hd-collection": {
    "minimum": {
      "os": "WINDOWS 7 (64bit)",
      "processor": "Intel Core i3 series (dual-core) or AMD equivalent or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon R7 260x",
      "directX": "Version 9.0",
      "storage": "12 GB available space",
      "additionalNotes": "Recommended Controller Xbox 360 Controller (Windows7/8/8.1) Xbox One Wireless Controller (Windows10) *Internet connection required for game activation. *Non-multi-thread supported CPUs are not guaranteed to operate correctly."
    },
    "recommended": {
      "os": "WINDOWS10 (64bit)",
      "processor": "Intel Core i7 3770 3.4GHz or AMD equivalent or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960",
      "directX": "Version 11",
      "storage": "12 GB available space",
      "additionalNotes": "Recommended Controller Xbox 360 Controller (Windows7/8/8.1) Xbox One Wireless Controller (Windows10) *Internet connection required for game activation."
    },
    "requirementsSource": "Steam"
  },
  "bayonetta": {
    "minimum": {
      "os": "Microsoft Windows 7 / 8 (8.1)/ 10",
      "processor": "Core i3 3220",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD6950 / GeForce GTX 570 (VRAM 768MB)",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 7 / 8 (8.1)/ 10",
      "processor": "Core i5 4460",
      "memory": "8 GB RAM",
      "graphics": "Radeon HD7870 / Geforce GTX 760 or more (VRAM 2GB or more)",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "vanquish": {
    "minimum": {
      "os": "Microsoft Windows 7 / 8 (8.1) / 10",
      "processor": "Intel Core i3 (2.9 GHz) or AMD equivalent",
      "memory": "4 GB RAM",
      "graphics": "Dx9 compliant video card with 1 GB VRAM (Nvidia GeForce 460 or AMD Radeon 5670)",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "OS: Microsoft Windows 7 / 8 (8.1) / 10",
      "processor": "Intel Core i5 (3.4 GHz) or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "Dx11 compliant video card with 2 GB RAM (Nvidia GeForce 660 Ti or AMD Radeon R9 270)",
      "directX": "Version 9.0c",
      "storage": "20 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "hi-fi-rush": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6500, Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GTX 1050, RX 560",
      "directX": "Version 12",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7-6700, Ryzen 5 1500X",
      "memory": "8 GB RAM",
      "graphics": "RTX 2070, RX 6600, Arc A750*",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "Please check Intel's website for Arc compatible CPU and motherboard requirements."
    },
    "requirementsSource": "Steam"
  },
  "metal-gear-rising-revengeance": {
    "minimum": {
      "os": "XP or Vista or 7 or 8",
      "processor": "Intel Core i5 2400",
      "memory": "2 GB RAM",
      "graphics": "Nvidia Geforce GTS 450",
      "directX": "Version 9.0c",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "XP or Vista or 7 or 8",
      "processor": "Intel Core i7 3770",
      "memory": "4 GB RAM",
      "graphics": "Nvidia Geforce GTX 650",
      "directX": "Version 9.0c",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "darksiders": {
    "minimum": {
      "os": "Windows XP SP3, Vista SP1, Windows 7, DirectX 9.0c",
      "processor": "AMD Athlon 64 Processor 3800+ 2.4Ghz or better, Intel Pentium 4 530 3.0Ghz Processor or better",
      "memory": "1GB XP, 2GB Vista / Windows 7",
      "storage": "12GB",
      "graphics": "NVIDIA (GeForce 8800/GeForce GT220) 256MB graphics card or better, ATI Radeon X1900 256MB graphics card or better ( must support pixel shader 3 )"
    },
    "recommended": {
      "os": "Windows XP SP3, Vista SP1, Windows 7, DirectX 9.0c",
      "processor": "AMD Athlon 64 X2 5200+ Dual Core 2.60Ghz, Intel Core 2 Duo E6420 Dual Core 2.13Ghz",
      "memory": "2GB XP, 3GB Vista / Windows 7",
      "storage": "12GB",
      "graphics": "NVIDIA (GeForce GTS 240) 256MB graphics card or better, ATI Radeon HD3870 256MB graphics card or better ( must support pixel shader 3 )"
    },
    "requirementsSource": "Steam"
  },
  "darksiders-ii": {
    "minimum": {
      "os": "Windows XP, Windows Vista SP1, Windows 7, Windows 8 or Windows 10 (64bit)",
      "processor": "2.0Ghz Intel Core2 Duo Processor or AMD equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA 9800 GT 512 MB Video Card or AMD equivalent",
      "directX": "Version 9.0c",
      "storage": "13 GB available space"
    },
    "recommended": {
      "os": "Windows 7, Windows 8 or Windows 10 (64bit)",
      "processor": "Any Quad-core AMD or Intel Processor",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 260 512MB Video Card or AMD equivalent",
      "directX": "Version 9.0c",
      "storage": "13 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "darksiders-iii": {
    "minimum": {
      "os": "Windows 7 / 8 / 10 64 bit",
      "processor": "AMD FX-8320 (3,5 GHz) / Intel i5-4690K (3,5 GHz) or better",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 660 / Radeon R7 370 with 2 GB VRAM",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 7 / 8 / 10 64 bit",
      "processor": "Intel Core i7-3930K (3.2 GHz)/AMD Ryzen 5 1600 (3.2 GHz) or better",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 480 / NVIDIA GeForce GTX 970 with 4 GB VRAM",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "We recommend using a controller."
    },
    "requirementsSource": "Steam"
  },
  "darksiders-genesis": {
    "minimum": {
      "os": "Windows 7, 8, Windows 10 (64 bit)",
      "processor": "AMD FX-8320 (3.5 GHz) / Intel i5-4690K (3.5 GHz) or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 7, 8, Windows 10 (64 bit)",
      "processor": "Intel Core i7-3930K (3.2 GHz)/AMD Ryzen 5 1600 (3.2 GHz) or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hellblade-senuas-sacrifice": {
    "minimum": {
      "os": "Windows 7, 8, 10",
      "processor": "Intel i5 3570K / AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "GTX 770 with 2GB VRAM / Radeon R9 280X 3GB",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "Minimum spec screen resolution: 1280x720"
    },
    "requirementsSource": "Steam"
  },
  "senuas-saga-hellblade-ii": {
    "minimum": {
      "os": "Windows 10/11 64 Bit",
      "processor": "Intel i5-8400 | AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1070 | AMD RX 5700 | Intel Arc A580",
      "storage": "70 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10/11 64 Bit",
      "processor": "Intel i7-10700K | AMD Ryzen 5 5600X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 3080 | AMD RX 6800 XT | Intel Arc A770",
      "storage": "70 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "f1-23": {
    "minimum": {
      "os": "Windows 10 64-bit (Version 21H1 or higher)",
      "processor": "Intel Core i3-2130 or AMD FX 4300 | For VR: Intel Core i5-9600k or AMD Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1050 Ti or AMD RX 470 | For Ray Tracing: GeForce RTX 2060 or Radeon RX 6700 XT | For VR: NVIDIA GTX 1660 Ti or AMD RX 590 | Driver NVIDIA 522.25 or AMD 23.2.1",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit (Version 21H1 or higher)",
      "processor": "Intel Core i5 9600K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1660 Ti or AMD RX 590 | For Ray Tracing: GeForce RTX 3070 or Radeon RX 6800 | For VR: NVIDIA RTX 2070 or AMD RX 6700 XT | Driver NVIDIA 528.49 or AMD 23.2.1",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "f1-24": {
    "minimum": {
      "os": "Windows 10 64-bit Version 21H1 or newer",
      "processor": "Intel Core i3-2130 | Core i5-9600k (VR) or AMD FX 4300 | Ryzen 5 2600X (VR)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1060 (6GB) | GTX 1660Ti (VR) | RTX 2060 (RT) // AMD RX 480 (8GB) | RX 590 (VR) | 6700XT (RT) // Intel Arc A380 (VR/RT)",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "GPU must support D3D_SHADER_MODEL_6_6."
    },
    "recommended": {
      "os": "Windows 10 64-bit Version 21H1 or newer",
      "processor": "Intel Core i5-9600k or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2070 (+VR) | RTX 3070 (RT) // AMD RX 6600XT | RX 6700XT (VR) | RX 6800 (RT) // Intel Arc A580 (VR/RT)",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "GPU must support D3D_SHADER_MODEL_6_6."
    },
    "requirementsSource": "Steam"
  },
  "f1-25": {
    "minimum": {
      "os": "Windows 10 64-bit Version 21H1 or newer",
      "processor": "Intel Core i5-6400 | Core i5-9600k (VR) or AMD Ryzen 3 1200 | Ryzen 5 2600X (VR)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1060 (6GB) | GTX 1660Ti (VR) | RTX 2060 (RT) // AMD RX 570 (8GB) | RX 590 (VR) | 6700XT (RT) // Intel Arc A380 (VR/RT)",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "CPU: AVX2, 4 cores @ 2.2Ghz or greater // GPU: Shader Model 6.6 or newer // Network: 1Mbps up with < 60ms ping"
    },
    "recommended": {
      "os": "Windows 10 64-bit Version 21H1 or newer",
      "processor": "Intel Core i5-9600k or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2070 (+VR) | RTX 3070 (RT) // AMD RX 6600XT | RX 6700XT (VR) | RX 6800 (RT) // Intel Arc A580 (VR/RT)",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "CPU: AVX2, 4 cores @ 2.2Ghz or greater // GPU: Shader Model 6.6 or newer // Network: 3Mbps up with < 30ms ping"
    },
    "requirementsSource": "Steam"
  },
  "ea-sports-wrc": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 5 2600X Intel i5 9600K",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 Radeon RX Vega 56",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 7 3700X Intel i5 10600K",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2070 Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "requirementsSource": "Steam"
  },
  "wrc-generations": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300 or AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GT 1030, 2 GB or AMD Radeon R7 360, 2 GB",
      "directX": "Version 12",
      "storage": "47 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790K or AMD Ryzen 5 2600",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 Ti, 6 GB or AMD Radeon RX Vega 64, 8 GB",
      "directX": "Version 12",
      "storage": "47 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wrc-10": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300 or AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti, 2 GB or AMD Radeon HD 7790, 2 GB",
      "directX": "Version 12"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790k or AMD Ryzen 5 2600",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070, 8 GB or AMD Radeon RX Vega 56, 8 GB",
      "directX": "Version 12"
    },
    "requirementsSource": "Steam"
  },
  "motogp-24": {
    "minimum": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i5-4590 (4 * 3300) | AMD FX-8350 (4 * 4000) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960 (4096 MB) | Radeon R9 285 (2048 MB)",
      "storage": "24 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i3-10100 (4 * 3600) | AMD Ryzen 5 1500X (4 * 3500) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce RTX 2070 (8192 MB) | Radeon RX 5700 (8192 MB)",
      "storage": "24 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "motogp-25": {
    "minimum": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i5-9600K (6 * 3700) | AMD Ryzen 5 1600 (6 * 3200) or equivalent",
      "memory": "12 GB RAM",
      "graphics": "GeForce GTX 970 (4096 MB) | Radeon RX 580 (8192 MB)",
      "directX": "Version 11",
      "storage": "24 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i9-9900k (8 * 3600) | AMD Ryzen 7 2700X (8 * 3700) or equivalent",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2080 (8192 MB) | Radeon RX 5700 (8192 MB)",
      "directX": "Version 11",
      "storage": "24 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ride-4": {
    "minimum": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i5-2500K / AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960 / GeForce GTX 1050",
      "directX": "Version 11",
      "storage": "43 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i7-5820K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1060 / Radeon RX 580",
      "directX": "Version 11",
      "storage": "43 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ride-5": {
    "minimum": {
      "os": "Windows 10 64-Bit or later",
      "processor": "Intel i3-10100 / AMD FX-8350 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1650 / Radeon RX 570 or equivalent",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit or later",
      "processor": "Intel i7-10700 / AMD Ryzen 5 5600X or equivalent",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2080 / AMD Radeon RX 6600 XT or equivalent",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-crew": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core2Quad Q9300 @ 2.5 GHz or better AMD Phenom II X4 945 @ 3 GHz or better",
      "memory": "4 GB RAM",
      "graphics": "nVidia GeForce GTX 460 or AMD Radeon HD5870 (1024MB VRAM with Shader Model 5.0 or higher)",
      "storage": "30 GB available space",
      "additionalNotes": "Keyboard required, XBOX 360 controller optional (or compatible controller). Game contains VMProtect anti-piracy technology."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core2Quad Q9300 @ 2.5 GHz or better AMD Phenom II X4 945 @ 3 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX580 or AMD Radeon HD6950 (1024MB VRAM with Shader Model 5.0 or higher)",
      "storage": "30 GB available space",
      "additionalNotes": "Peripherals Supported: Windows-compatible keyboard, mouse, racing wheel, headset, optional controller (Xbox One Controller or Xbox 360 Controller for Windows recommended) Multiplayer: 1024 kbps or faster broadband connection *Supported Video Cards at Time of Release: AMD Radeon HD 4870 / 5000 / 6000 / 7000 / R7 / R9 series, NVIDIA GeForce GTX 260 / 400 / 500 / 600 / 700 / TITAN series. Game contains VMProtect anti-piracy technology."
    },
    "requirementsSource": "Steam"
  },
  "trackmania": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2500k, AMD FX 6100",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD Radeon R9 270X",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-4690K, AMD Ryzen5 1500X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD Radeon RX 480",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "trials-rising": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400, AMD FX-4100",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti or AMD Radeon HD 7770",
      "directX": "Version 11",
      "storage": "23 GB available space"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5 3470, AMD FX 6100",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD Radeon R9 270X",
      "directX": "Version 11",
      "storage": "23 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hot-wheels-unleashed": {
    "minimum": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i5-2500K / AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960 / GeForce GTX 1050",
      "directX": "Version 11",
      "storage": "22 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i7-5820K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1060 / Radeon RX 580",
      "directX": "Version 11",
      "storage": "22 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hot-wheels-unleashed-2": {
    "minimum": {
      "os": "Windows 10 64-Bit or later",
      "processor": "Intel Core i5-4590 or equivalent / AMD FX-4350 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 / Radeon RX 460",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit or later",
      "processor": "Intel Core i9-9900k or equivalent / AMD Ryzen 7 2700X or equivalent",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2070 Super / Radeon RX 6800 XT",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "wreckfest": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3 with 2.8 GHz or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce GTX 560 or AMD Radeon HD 7770",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "This config will run the game with approx 30 FPS on 1080p"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5 with 3.0 GHz or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD Radeon R9 380X",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "This config will run the game with approx 60 FPS on 1080p"
    },
    "requirementsSource": "Steam"
  },
  "snowrunner": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "Intel i3-4130 3.4 GHz / AMD Ryzen 3 2200U 3.4 GHz",
      "memory": "8 GB RAM",
      "graphics": "2 GB, GeForce GTX 660 / Radeon R9 270",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "Intel i7-8700 3.2 GHz / AMD Ryzen 7 2700 3.2 GHz",
      "memory": "16 GB RAM",
      "graphics": "4 GB, GeForce GTX 970 / Radeon RX 580",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mudrunner": {
    "minimum": {
      "os": "Windows Vista/7/8/10 (64-bit)",
      "processor": "Intel Pentium Dual Core 2.0GHz or equivalent",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 9600 GT or equivalent",
      "storage": "1 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION AND ONLINE GAME. Gamepad Microsoft Xbox Controller for Windows. Confirmed Steering Wheel support for Logitech G25/G27 - Other models have not been tested."
    },
    "recommended": {
      "os": "Windows Vista/7/8/10 (64-bit)",
      "processor": "Intel Core 2 Duo 2.5GHz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 470 or equivalent",
      "storage": "1 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION AND ONLINE GAME. Gamepad Microsoft Xbox Controller for Windows. Confirmed Steering Wheel support for Logitech G25/G27 - Other models have not been tested."
    },
    "requirementsSource": "Steam"
  },
  "ea-sports-fc-24": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i5-6600K @ 3.50GHz or AMD Ryzen 5 1600 @ 3.2 GHZ",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti 4GB or AMD Radeon RX 570 4GB",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "DirectX: 12 Compatible video card or equivalent (feature level 12_0)"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i7-6700 @ 3.40GHz or AMD Ryzen 7 2700X @ 3.7 GHZ",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 or AMD RX 5600 XT",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "DirectX: 12 Compatible video card or equivalent (feature level 12_0)"
    },
    "requirementsSource": "Steam"
  },
  "ea-sports-fc-25": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "AMD Ryzen 5 1600 or Intel Core i5 6600k",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 570 or Nvidia GTX 1050 Ti",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update).",
      "processor": "AMD Ryzen 7 2700X or Intel Core i7 6700",
      "memory": "12 GB RAM",
      "graphics": "AMD RX 5600 XT or Nvidia GTX 1660",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ea-sports-fc-26": {
    "minimum": {
      "os": "Windows 10/11 - 64-Bit (Latest Update).",
      "processor": "AMD Ryzen 5 1600 or Intel Core i5 6600k",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 570 or Nvidia GTX 1050 Ti",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11 - 64-Bit (Latest Update).",
      "processor": "AMD Ryzen 7 2700X or Intel Core i7 6700",
      "memory": "12 GB RAM",
      "graphics": "AMD RX 5600 XT or Nvidia GTX 1660",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "fifa-23": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i5 6600k or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 570",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i7 6700 or AMD Ryzen 7 2700X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 or AMD Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "fifa-22": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i3-6100 @ 3.7GHz or AMD Athlon X4 880K @4GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB or AMD Radeon HD 7850 2GB",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel i5-3550 @ 3.40GHz or AMD FX 8150 @ 3.6GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or AMD Radeon R9 270X",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "fifa-21": {
    "minimum": {
      "os": "Windows 10 - 64-Bit",
      "processor": "Intel Core i3-6100 @ 3.7GHz or AMD Athlon X4 880K @4GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB or AMD Radeon HD 7850 2GB",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit",
      "processor": "Intel i5-3550 @ 3.40GHz or AMD FX 8150 @ 3.6GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or AMD Radeon R9 270X",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "nba-2k24": {
    "minimum": {
      "os": "Windows 10 64-bit or Windows 11 64-bit",
      "processor": "Intel Core i3-2100 @ 3.10 GHz/ AMD FX-6200 @ 3.80 GHz or better",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GT 450 1GB/ ATI Radeon HD 7770 1 GB or better",
      "directX": "Version 11",
      "storage": "150 GB available space",
      "additionalNotes": "Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2012. In order to play NBA 2K24 on PC, you need a processor capable of supporting SSE 4.2 and AVX."
    },
    "recommended": {
      "os": "Windows 10 64-bit or Windows 11 64-bit",
      "processor": "Intel Core i5-4430 @ 3 GHz/ AMD FX-8370 @ 3.4 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 2GB/ ATI Radeon R9 270 2GB or better",
      "directX": "Version 11",
      "storage": "150 GB available space",
      "additionalNotes": "Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2012. In order to play NBA 2K24 on PC, you need a processor capable of supporting SSE 4.2 and AVX."
    },
    "requirementsSource": "Steam"
  },
  "nba-2k25": {
    "minimum": {
      "os": "Windows 10 64-Bit (latest update)",
      "processor": "Intel Core i3-9100 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 4 GB or AMD Radeon RX 570 4 GB or Intel Arc A580",
      "directX": "Version 12",
      "storage": "150 GB available space",
      "additionalNotes": "SSD Required. Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2019. In order to play NBA 2K25 on PC, you need a processor capable of supporting AVX2 and a graphics card capable of supporting DirectX feature level 12.0."
    },
    "recommended": {
      "os": "Windows 10 64-Bit (latest update)",
      "processor": "Intel Core i5-10600 or AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 8 GB or AMD Radeon RX 5700 8 GB or Intel Arc A770",
      "directX": "Version 12",
      "storage": "150 GB available space",
      "additionalNotes": "SSD Required. Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2019. In order to play NBA 2K25 on PC, you need a processor capable of supporting AVX2 and a graphics card capable of supporting DirectX feature level 12.0."
    },
    "requirementsSource": "Steam"
  },
  "nba-2k26": {
    "minimum": {
      "os": "Windows 10 64-Bit (latest update)",
      "processor": "Intel Core i3-9100 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 5 GB or AMD Radeon RX 5500 XT 4 GB or Intel Arc A580",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD Required. Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2019. In order to play NBA 2K26 on PC, you need a processor capable of supporting AVX2 and a graphics card capable of supporting DirectX feature level 12.0."
    },
    "recommended": {
      "os": "Windows 11 64-Bit (latest update)",
      "processor": "Intel Core i5-10600 or AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 8 GB or AMD Radeon RX 5700 8 GB or Intel Arc A770",
      "directX": "Version 12",
      "storage": "110 GB available space",
      "additionalNotes": "SSD Required. Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2019. In order to play NBA 2K26 on PC, you need a processor capable of supporting AVX2 and a graphics card capable of supporting DirectX feature level 12.0."
    },
    "requirementsSource": "Steam"
  },
  "wwe-2k24": {
    "minimum": {
      "os": "64-bit: Windows 10",
      "processor": "Intel Core i5-3550 / AMD FX 8150",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 / Radeon RX 480",
      "directX": "Version 12",
      "storage": "90 GB available space",
      "additionalNotes": "SSD recommended | AVX - Compatible processor | At least 3GB of Video Memory"
    },
    "recommended": {
      "os": "64-bit: Windows 10",
      "processor": "Intel i7-4790 / AMD FX 8350",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070 / Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "90 GB available space",
      "additionalNotes": "SSD recommended | AVX - Compatible processor | At least 6GB of Video Memory"
    },
    "requirementsSource": "Steam"
  },
  "wwe-2k25": {
    "minimum": {
      "os": "Win 10 64 Bit",
      "processor": "Intel Core i5-4460 / AMD Ryzen 5 1400",
      "memory": "12 GB RAM",
      "graphics": "GeForce GTX 1060 / Radeon RX 480",
      "directX": "Version 12",
      "storage": "103 GB available space",
      "additionalNotes": "At least 3 GB Video Memory, SSD recommended, CPU must support AVX2 & F16C"
    },
    "recommended": {
      "os": "Win 10 64 Bit",
      "processor": "Intel i7-4790 / Ryzen 5 1600",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070 / Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "103 GB available space",
      "additionalNotes": "At least 6 GB Video Memory, SSD recommended, CPU must support AVX2 & F16C"
    },
    "requirementsSource": "Steam"
  },
  "madden-nfl-24": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i5 6700k*(4-cores; 8-threads) or AMD Ryzen 5 1600",
      "memory": "10 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 570",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i7 8700(6-core; 12-thread) or AMD Ryzen 7 2700X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660 or AMD Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "madden-nfl-25": {
    "minimum": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i7-6700K (4-cores; 8-threads) or AMD Ryzen 5 1600",
      "memory": "10 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti 4GB or AMD Radeon RX 570 4GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "DirectX 12 compatible video card (feature level 12_0)"
    },
    "recommended": {
      "os": "Windows 10 - 64-Bit (Latest Update)",
      "processor": "Intel Core i7-8700K (6-core; 12-thread) or AMD Ryzen 7 2700X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 8GB or AMD RX 6600 XT 8GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "DirectX 12 compatible video card (feature level 12_0)"
    },
    "requirementsSource": "Steam"
  },
  "f1-manager-2024": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4590 or AMD FX-8370",
      "memory": "8 GB RAM",
      "graphics": "(3GB VRAM) Nvidia GeForce GTX 960, AMD R9 280x or Intel Arc 750",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10, 11 64-bit",
      "processor": "Intel Core i7-7700 or AMD Ryzen 7 2700",
      "memory": "16 GB RAM",
      "graphics": "(4GB VRAM) GeForce GTX 1080, Radeon RX 580 or Intel Arc 770",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "football-manager-2024": {
    "minimum": {
      "os": "Windows 10/11 with updates - 64 bit",
      "processor": "Intel Core 2 or AMD Athlon 64 X2",
      "memory": "4 GB RAM",
      "graphics": "Intel GMA X4500, NVIDIA GeForce 9600M GT, AMD/ATI Mobility Radeon HD 3650 - requires 256MB VRAM and DirectX 11",
      "directX": "Version 11",
      "storage": "7 GB available space",
      "additionalNotes": "Display: 1024x768. Performance scales with higher-end systems. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "civilization-vi": {
    "minimum": {
      "os": "Windows 7x64 / Windows 8.1x64 / Windows 10x64",
      "processor": "Intel Core i3 2.5 Ghz or AMD Phenom II 2.6 Ghz or greater",
      "memory": "4 GB RAM",
      "graphics": "1 GB & AMD 5570 or nVidia 450 or Intel Integrated Graphics 530",
      "directX": "Version 11",
      "storage": "17 GB available space",
      "additionalNotes": "Initial installation requires one-time Internet connection for Steam authentication; software installations required (included with the game) include Steam Client, Microsoft Visual C++ 2012 and 2015 Runtime Libraries, and Microsoft DirectX. Internet connection and acceptance of Steam Subscriber Agreement required for activation. See for details."
    },
    "recommended": {
      "os": "Windows 7x64 / Windows 8.1x64 / Windows 10x64",
      "processor": "Fourth Generation Intel Core i5 2.5 Ghz or AMD FX8350 4.0 Ghz or greater",
      "memory": "8 GB RAM",
      "graphics": "2GB & AMD 7970 or nVidia 770 or greater",
      "directX": "Version 11",
      "storage": "23 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "civilization-vii": {
    "minimum": {
      "os": "Win 10 64 Bit",
      "processor": "Intel i5-4690 / Intel i3-10100 / AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1050 / AMD RX 460 / Intel Arc A380",
      "directX": "Version 12",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Win 10 64 Bit",
      "processor": "Intel Core i5-10400 / AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2060 / AMD RX 6600 / Intel Arc A750",
      "directX": "Version 12",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "age-of-empires-ii-definitive-edition": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core 2 Duo or AMD Athlon 64x2 5600+",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GT 420 or ATI Radeon HD 6850 or Intel HD Graphics 4000 or better with 2 GB VRAM",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "2GB of video memory + 4GB of system memory required"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "2.4 Ghz i5 or greater or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 650 or AMD HD 5850 or better",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "age-of-empires-iv": {
    "minimum": {
      "os": "Windows 10 64bit | Windows 11 64bit",
      "processor": "Intel Core i5-6300U or AMD Ryzen 5 2400G | CPU with AVX support required",
      "memory": "8 GB RAM",
      "graphics": "Intel HD 520 or AMD Radeon RX Vega 11",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit | Windows 11 64bit",
      "processor": "3.6 GHz 6-core (Intel i5) or AMD Ryzen 5 1600 | CPU with AVX support required",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce 970 GPU or AMD Radeon RX 570 GPU with 4GB of VRAM",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "4 GB of video RAM and 16 GB of system RAM"
    },
    "requirementsSource": "Steam"
  },
  "age-of-mythology-retold": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel i3-4130 or AMD FX 4350 at 2.4GHZ+ with 2 cores / 4 threads and AVX support",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 645 or AMD Radeon Vega 8 or Intel Iris Graphics 550 or better",
      "directX": "Version 12",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "3.6 Ghz i5 or greater or AMD equivalent and AVX support",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 or AMD Radeon RX 570 or better",
      "directX": "Version 12",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "company-of-heroes-2": {
    "minimum": {
      "memory": "2GB RAM",
      "processor": "2Ghz Intel Core2 Duo or equivalent",
      "graphics": "512MB Direct3D 10 capable video card (GeForce 8800 GT or Radeon HD 2900XT)",
      "os": "32bit Vista",
      "storage": "30GB free Hard disc space"
    },
    "recommended": {
      "memory": "4GB RAM",
      "processor": "3Ghz Intel i5 quad core or equivalent",
      "graphics": "1024 MB Direct3D 11 capable video card (GeForce GTX 470 or Radeon HD 5850)",
      "os": "64bit Windows 7 and above",
      "storage": "30GB free Hard disc space"
    },
    "requirementsSource": "Steam"
  },
  "company-of-heroes-3": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i5 6th-gen or AMD Ryzen desktop processor with 4 cores @3GHz, or equivalent performance",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 950, AMD Radeon R9 370, or equivalent performance",
      "directX": "Version 12",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i7 8th-gen or AMD Ryzen desktop processor with 8 cores @ 3GHz or equivalent performance",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660, AMD Radeon RX 5600, or equivalent performance",
      "directX": "Version 12",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "total-war-warhammer-iii": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel i3/Ryzen 3 series",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GTX 900/AMD RX 400 series | Intel Iris Xe Graphics",
      "directX": "Version 11",
      "storage": "120 GB available space",
      "additionalNotes": "This game may be updated over time and have paid for and free. additional content released for it. Please be aware that this may increase the minimum requirements for running the game above the specification stated here. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5/Ryzen 5 series",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1660 Ti/AMD RX 5600-XT/Intel Arc A750",
      "directX": "Version 11",
      "storage": "120 GB available space",
      "additionalNotes": "8GB Memory if using integrated GPU. Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "total-war-warhammer-ii": {
    "minimum": {
      "os": "Windows 7 64Bit",
      "processor": "Intel Core 2 Duo 3.0Ghz",
      "memory": "5 GB RAM",
      "graphics": "NVIDIA GTX 460 1GB | AMD Radeon HD 5770 1GB | Intel HD4000 @720p",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 7 / 8 (8.1)/ 10 64Bit",
      "processor": "Intel Core i5-4570 3.20GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 4GB | AMD Radeon R9 290X 4GB @1080p",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "total-war-three-kingdoms": {
    "minimum": {
      "os": "Windows 7 64 Bit",
      "processor": "Intel Core 2 Duo 3.00Ghz",
      "memory": "4 GB RAM",
      "graphics": "GTX 650 Ti 1GB|HD 7850 1GB|Intel UHD Graphics 620",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "6GB Memory if using integrated GPU."
    },
    "recommended": {
      "os": "Windows 10 64 Bit",
      "processor": "Intel i5-6600 | Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "GTX 970 | R9 Fury X 4GB VRAM",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "total-war-rome-ii": {
    "minimum": {
      "os": "XP/ Vista / Windows 7 / Windows 8",
      "processor": "2 GHz Intel Dual Core processor / 2.6 GHz Intel Single Core processor",
      "memory": "2GB RAM",
      "graphics": "512 MB DirectX 9.0c compatible card (shader model 3, vertex texture fetch support).",
      "directX": "9.0c",
      "storage": "35 GB HD space"
    },
    "recommended": {
      "os": "Windows 7 / Windows 8",
      "processor": "2nd Generation Intel Core i5 processor (or greater)",
      "memory": "4GB RAM",
      "graphics": "1024 MB DirectX 11 compatible graphics card.",
      "directX": "11",
      "storage": "35 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "total-war-pharaoh": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel i3-2100 / AMD FX-4300",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 / AMD R9 270",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel i5-6600/Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1660 Ti / AMD RX 480",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "crusader-kings-iii": {
    "minimum": {
      "os": "Windows 10 Home 64 bit",
      "processor": "Intel Core i5-750 | AMD FX 4300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 | AMD Radeon HD 7870 | Intel Arc A310 | Intel Iris Plus G7 | AMD Radeon Vega 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 10 Home 64 bit or Windows 11",
      "processor": "Intel Core i5-8400 | AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 | AMD Radeon RX 480 | Intel Arc A580",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "europa-universalis-iv": {
    "minimum": {
      "os": "Windows 10 Home 64 bit",
      "processor": "Intel Core i3-2105 / AMD FX 4300",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 460 / AMD Radeon HD 5850",
      "directX": "9.0c",
      "storage": "6 GB HD space"
    },
    "recommended": {
      "os": "Windows 10 Home 64 bit",
      "processor": "Intel Core i3 3240 / AMD FX 8120",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 560 Ti",
      "directX": "9.0c",
      "storage": "6 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "hearts-of-iron-iv": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel Core i5 750 | AMD FX 4300",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 470 (1.28GB) | AMD HD 5850 (1GB) | Intel Iris Xe G7 (Tiger Lake) | AMD Radeon RX Vega 11",
      "directX": "Version 9.0c",
      "storage": "2 GB available space",
      "additionalNotes": "Mouse and keyboard are required. / Latest available WHQL drivers from both manufacturers/ Internet Connection or LAN for multiplayer, Up to 32 other players in multiplayer mode."
    },
    "recommended": {
      "os": "Windows 10 Home 64 bit",
      "processor": "Intel Core i5 2500K | AMD Ryzen 3 2200G",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 570 (1.28GB) | AMD Radeon HD 7970 (3GB) | Intel Iris Xe G7 (Tiger Lake)",
      "directX": "Version 9.0c",
      "storage": "2 GB available space",
      "additionalNotes": "Mouse and keyboard are required. / Latest available WHQL drivers from both manufacturers. / Internet Connection or LAN for multiplayer, Up to 32 other players in multiplayer mode."
    },
    "requirementsSource": "Steam"
  },
  "stellaris": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel iCore i3-530 or AMD FX-6350",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 460 or AMD ATI Radeon HD 5870 (1GB VRAM), or AMD Radeon RX Vega 11 or Intel HD Graphics 4600",
      "directX": "Version 9.0c",
      "storage": "10 GB available space",
      "additionalNotes": "Controller support: 3-button mouse, keyboard and speakers. Special multiplayer requirements: Internet Connection"
    },
    "recommended": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel iCore i5-3570K or AMD Ryzen 5 2400G",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 560 Ti (1GB VRAM) or AMD Radeon R7 370 (2 GB VRAM)",
      "directX": "Version 12",
      "storage": "10 GB available space",
      "additionalNotes": "Controller support: 3-button mouse, keyboard and speakers. Special multiplayer requirements: Internet Connection"
    },
    "requirementsSource": "Steam"
  },
  "xcom-2": {
    "minimum": {
      "os": "Windows 7, 64-bit",
      "processor": "Intel Core 2 Duo E4700 2.6 GHz or AMD Phenom 9950 Quad Core 2.6 GHz",
      "memory": "4 GB RAM",
      "graphics": "1GB ATI Radeon HD 5770, 1GB NVIDIA GeForce GTX 460 or better",
      "directX": "Version 11",
      "storage": "45 GB available space",
      "additionalNotes": "Initial installation requires one-time Internet connection for Steam authentication; software installations required (included with the game) include Steam Client, Microsoft Visual C++2012 and 2013 Runtime Libraries and Microsoft DirectX."
    },
    "recommended": {
      "os": "Windows 7, 64-bit",
      "processor": "3GHz Quad Core",
      "memory": "8 GB RAM",
      "graphics": "2GB ATI Radeon HD 7970, 2GB NVIDIA GeForce GTX 770 or better",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "xcom-enemy-unknown": {
    "minimum": {
      "os": "Windows Vista",
      "processor": "2 GHz Dual Core",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8600 GT / ATI Radeon HD 2600 XT or greater",
      "directX": "9.0",
      "storage": "20 GB HD space"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "2 GHz Dual Core (Intel Core 2 Duo 2.4 GHz or Athlon X2 2.7 GHz)",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce 9000 series / ATI Radeon HD 3000 series or greater",
      "directX": "9.0",
      "storage": "20 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "cities-skylines": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel Core I7 930 | AMD FX 6350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTS 450 (1 GB) | AMD R7 250 (2 GB) | Intel Iris Xe G7 (Tiger Lake)",
      "directX": "Version 9.0c",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10 Home 64 bit",
      "processor": "Intel Core I7 2700K | AMD Ryzen 7 2700X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 580 (1.5 GB) | AMD Radeon RX 560 (4 GB)",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "cities-skylines-ii": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel Core i7-6700K | AMD Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 (4 GB) | AMD Radeon RX 480 (8 GB)",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10 Home 64 Bit | Windows 11",
      "processor": "Intel Core i5-12600K | AMD Ryzen 7 5800X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce RTX 3080 (10 GB) | AMD Radeon RX 6800 XT (16 GB)",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-sims-4": {
    "minimum": {
      "os": "64 Bit Required. Windows 10",
      "processor": "3.3 GHz Intel Core i3-3220 (2 cores, 4 threads), AMD Ryzen 3 1200 3.1 GHz (4 cores) or better",
      "memory": "4 GB RAM",
      "graphics": "128 MB of Video RAM and support for Pixel Shader 3.0. Supported Video Cards: NVIDIA GeForce 6600 or better, ATI Radeon X1300 or better, Intel GMA X4500 or better",
      "directX": "Version 11",
      "storage": "26 GB available space"
    },
    "recommended": {
      "os": "64 Bit Windows 10",
      "processor": "Intel core i5 (4 cores), AMD Ryzen 5 or better",
      "memory": "8 GB RAM",
      "graphics": "1 GB of Video RAM, NVIDIA GTX 650, AMD Radeon HD 7750, or better",
      "directX": "Version 11",
      "storage": "51 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-sims-3": {
    "minimum": {
      "os": "Windows XP (Service Pack 2) or Windows Vista (Service Pack 1)",
      "processor": "(XP) 2.0 GHz P4 processor or equivalent; (Vista) 2.4 GHz P4 processor or equivalent",
      "memory": "(XP) 1 GB; (Vista) 1.5 GB",
      "graphics": "128 MB Video Card with support for Pixel Shader 2.0",
      "storage": "At least 6.5 GB of hard drive space with at least 1 GB additional space for custom content"
    },
    "requirementsSource": "Steam"
  },
  "planet-zoo": {
    "minimum": {
      "os": "Windows 7 (SP1+)/8.1/10 64bit",
      "processor": "Intel i5-2500 / AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 (2GB) / AMD Radeon R9 270X (2GB)",
      "storage": "16 GB available space",
      "additionalNotes": "Minimum specifications may change during development"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel i7-4770k / AMD Ryzen 5 1600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 (8GB) or AMD Radeon RX 580 (8GB)",
      "storage": "16 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "planet-coaster": {
    "minimum": {
      "os": "Windows 7 (SP1+)/8.1/10 64bit",
      "processor": "Intel i5-2300/AMD FX-4300",
      "memory": "8 GB RAM",
      "graphics": "nVidia GTX 560 (2GB)/AMD Radeon 7850 (2GB)",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (SP1+)/8.1/10 64bit",
      "processor": "Intel i7-4770/AMD FX-8350",
      "memory": "12 GB RAM",
      "graphics": "nVidia GTX 980 (4GB)/AMD R9 380 (4GB)",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "planet-coaster-2": {
    "minimum": {
      "os": "Windows 10 64bit (22H2)",
      "processor": "Intel i5-6600K / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6GB VRAM) / AMD Radeon RX 5600XT (6GB VRAM) / Intel Arc A750 (8GB VRAM)",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "SSD Recommended"
    },
    "recommended": {
      "os": "Windows 10,11 64bit",
      "processor": "Intel i7-10700K / AMD Ryzen 7 5800",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 Super (8GB VRAM) / AMD Radeon RX 6700 XT (12GB VRAM) / Intel Arc A770 (16GB VRAM)",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "jurassic-world-evolution": {
    "minimum": {
      "os": "Windows 7 (SP1+)/8.1/10 64bit",
      "processor": "Intel i5-2300/AMD FX-4300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 (Legacy GPU: GeForce GTX 660) / AMD Radeon 7850 (2GB)",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (SP1+) / 8.1/10 64bit",
      "processor": "Intel i7-4770/AMD FX-8350",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 / AMD RX 480",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jurassic-world-evolution-2": {
    "minimum": {
      "os": "Windows 10 64bit (min version 1809)",
      "processor": "Intel i5-4590/AMD FX 8370",
      "memory": "8 GB RAM",
      "graphics": "(4GB VRAM) NVIDIA GeForce GTX 1050Ti (Legacy GPU: GeForce GTX 960) / AMD Radeon RX 470",
      "directX": "Version 12",
      "storage": "14 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit (min version 1809)",
      "processor": "Intel i7-5775C/AMD Ryzen 5 1500X",
      "memory": "12 GB RAM",
      "graphics": "(6GB VRAM) NVIDIA GeForce GTX 1070 / AMD RX 570 (8GB)",
      "directX": "Version 12",
      "storage": "14 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "microsoft-flight-simulator": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i5-4460 | AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 770 | AMD Radeon RX 570",
      "directX": "Version 11",
      "storage": "150 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel i5-8400 | AMD Ryzen 5 1500X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 970 | AMD Radeon RX 590",
      "directX": "Version 11",
      "storage": "150 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "microsoft-flight-simulator-2024": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 5 2600X or Intel Core i7-6800K",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX 5700 or GeForce GTX 970",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "Network Speed of 10 Mbps Bandwidth"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 7 2700X or Intel Core i7-10700K",
      "memory": "32 GB RAM",
      "graphics": "Radeon RX 5700 XT or GeForce RTX 2080",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "Network Speed of 50 Mbps Bandwidth"
    },
    "requirementsSource": "Steam"
  },
  "farming-simulator-22": {
    "minimum": {
      "os": "Windows 10 Home (x64)",
      "processor": "Intel Core i5-3330 or AMD FX-8320 or better",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 660 or AMD Radeon R7 265 or better (min 2GB VRAM)",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "These system requirements can´t cover all possible system configurations so issues could occur that influence the functionality in some cases."
    },
    "recommended": {
      "os": "Windows 10 Home (x64)",
      "processor": "Intel Core i5-5675C or AMD Ryzen 5 1600 or better",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 or Radeon RX 570 or better (min 6GB VRAM)",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "These system requirements can´t cover all possible system configurations so issues could occur that influence the functionality in some cases."
    },
    "requirementsSource": "Steam"
  },
  "farming-simulator-25": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-6400, AMD Ryzen 5 1400, or better",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1050Ti, AMD Radeon RX 470 graphics card or better (min 3GB VRAM, DX12 support)",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "These system requirements can´t cover all possible system configurations so issues could occur that avoid or influence the functionality in some cases."
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i7-10700, AMD Ryzen 7 3800X, or better",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce RTX 2070, AMD Radeon RX 5700 XT, Intel Arc A750 graphics card or better (min 8GB VRAM, DX12 support)",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "These system requirements can´t cover all possible system configurations so issues could occur that influence the functionality in some cases."
    },
    "requirementsSource": "Steam"
  },
  "powerwash-simulator": {
    "minimum": {
      "os": "Windows 8 (64-bit) or newer",
      "processor": "Intel i5-760 (4*2800), AMD Phenom II",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 760, AMD R7-260X",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Requires a 64-bit processor and operating system"
    },
    "requirementsSource": "Steam"
  },
  "house-flipper": {
    "minimum": {
      "os": "Windows 7 (64-bit) or newer",
      "processor": "Intel Core i3 3,20GHz / AMD Phenom II X4 955 3,2 GHz",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 560 / AMD R7-260X",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-8400 / AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 970 / AMD Radeon RX 580",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "house-flipper-2": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "AMD Ryzen 5 1st gen / Intel Core i5 7th gen",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 580 4GB / NVIDIA GeForce GTX 1060 6GB",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "AMD Ryzen 5 3rd gen / Intel Core i5 10th gen",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 5700XT 8GB / NVIDIA RTX 2070 8GB",
      "directX": "Version 11",
      "storage": "14 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "pc-building-simulator": {
    "minimum": {
      "os": "Windows 7 or higher",
      "processor": "Intel Core i5-2500K or AMD Athlon X4 740 (or equivalent)",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 660 (2048 MB) or Radeon R9 285 (2048 MB) - Integrated GPUs may work but are not supported.",
      "directX": "Version 9.0c",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hades": {
    "minimum": {
      "os": "Windows 7 SP1",
      "processor": "Dual Core 2.4 GHz",
      "memory": "4 GB RAM",
      "graphics": "1GB VRAM / DirectX 10+ support",
      "directX": "Version 10",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 7 SP1",
      "processor": "Dual Core 3.0 GHz+",
      "memory": "8 GB RAM",
      "graphics": "2GB VRAM / DirectX 10+ support",
      "directX": "Version 10",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "hades-ii": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Dual Core 2.4 GHz",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 950, Radeon R7 360, or Intel HD Graphics 630",
      "storage": "11 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Quad Core 2.4ghz",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 2060, Radeon RX 5600 XT, or Intel Arc A580",
      "storage": "11 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "hollow-knight": {
    "minimum": {
      "os": "Windows 7 (64bit)",
      "processor": "Intel Core 2 Duo E5200",
      "memory": "4 GB RAM",
      "graphics": "GeForce 9800GTX+ (1GB)",
      "directX": "Version 10",
      "storage": "9 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64bit)",
      "processor": "Intel Core i5",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 560",
      "directX": "Version 11",
      "storage": "9 GB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "hollow-knight-silksong": {
    "minimum": {
      "os": "Windows 10 version 21H1 (build 19043) or newer",
      "processor": "Intel Core i3-3240, AMD FX-4300",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 560 Ti (1GB), Radeon HD 7750 (1GB)",
      "directX": "Version 10",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 10 version 21H1 (build 19043) or newer",
      "processor": "Intel Core i5-3470",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 (2GB), Radeon R9 380 (2GB)",
      "directX": "Version 10",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dead-cells": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "Intel i5+",
      "memory": "2 GB RAM",
      "graphics": "Nvidia 450 GTS / Radeon HD 5750 or better",
      "storage": "500 MB available space",
      "additionalNotes": "DirectX 9.1+ or OpenGL 3.2+"
    },
    "recommended": {
      "os": "Windows 7+",
      "processor": "Intel i5+",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTX 460 / Radeon HD 7800 or better",
      "storage": "500 MB available space",
      "additionalNotes": "DirectX 9.1+ or OpenGL 3.2+"
    },
    "requirementsSource": "Steam"
  },
  "celeste": {
    "minimum": {
      "os": "Windows 7 or newer",
      "processor": "Intel Core i3 M380",
      "memory": "2 GB RAM",
      "graphics": "Intel HD 4000",
      "directX": "Version 10",
      "storage": "1200 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "cuphead": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core2 Duo E8400, 3.0GHz or AMD Athlon 64 X2 6000+, 3.0GHz or higher",
      "memory": "3 GB RAM",
      "graphics": "Geforce 9600 GT or AMD HD 3870 512MB or higher",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "undertale": {
    "minimum": {
      "os": "Windows XP, Vista, 7, 8, or 10",
      "memory": "2 GB RAM",
      "graphics": "128MB",
      "storage": "200 MB available space"
    },
    "recommended": {
      "os": "Windows XP, Vista, 7, or 10",
      "processor": "2GHz+",
      "memory": "3 GB RAM",
      "graphics": "512MB",
      "storage": "200 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "deltarune": {
    "minimum": {
      "os": "Windows 10 or higher",
      "memory": "2 GB RAM",
      "graphics": "128 MB",
      "directX": "Version 12",
      "storage": "1 GB available space"
    },
    "recommended": {
      "os": "Windows 10 or higher",
      "memory": "4 GB RAM",
      "graphics": "512MB",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "stardew-valley": {
    "minimum": {
      "os": "Windows Vista or greater",
      "processor": "2 Ghz",
      "memory": "2 GB RAM",
      "graphics": "256 mb video memory, shader model 3.0+",
      "directX": "Version 10",
      "storage": "500 MB available space"
    },
    "requirementsSource": "Official publisher"
  },
  "ori-and-the-blind-forest": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core 2 Duo E4500 @ 2.2GHz or AMD Athlon 64 X2 5600+ @ 2.8 GHz",
      "memory": "4 GB RAM",
      "graphics": "GeForce 240 GT or Radeon HD 6570 – 1024 MB (1 gig)",
      "directX": "Version 9.0c",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Intel Core i5 2300 or AMD FX6120",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 550 Ti or Radeon HD 6770",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ori-and-the-will-of-the-wisps": {
    "minimum": {
      "os": "Windows 10 Version 18362.0 or higher",
      "processor": "AMD Athlon X4 | Intel Core i5 4460",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 950 | AMD R7 370",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 10 Version 18362.0 or higher",
      "processor": "AMD Ryzen 3 | Intel i5 Skylake",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 970 | AMD RX 570",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "inside": {
    "minimum": {
      "os": "Windows 10 (64-bit OS required)",
      "processor": "Intel Core 2 Quad Q6600 @ 2.4 GHz, AMD FX 8120 @ 3.1 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GT 630 / 650m, AMD Radeon HD6570 or equivalent",
      "directX": "Version 9.0c",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 10 or later (64-bit OS required)",
      "processor": "Intel i7 920 @ 2.7 GHz, AMD Phenom II 945 @ 3.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660, Radeon R9-270",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "limbo": {
    "minimum": {
      "os": "Windows 10 or later",
      "processor": "2 GHz",
      "memory": "4GB",
      "storage": "150MB",
      "graphics": "Integrated graphics from 2020 or later. Shader Model 3.0 required",
      "directX": "9.0c"
    },
    "requirementsSource": "Steam"
  },
  "dave-the-diver": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i3 Dual Core",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce GTS 450 / AMD Radeon HD 5570",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 (Hexa Core) / i7 (Quad Core)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 3GB / AMD RX 480",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "balatro": {
    "minimum": {
      "os": "Windows 7, 8, 10, 11 x64",
      "processor": "Intel Core i3",
      "memory": "1 GB RAM",
      "graphics": "OpenGL 2.1 compatible graphics card, integrated graphics",
      "storage": "150 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "slay-the-spire": {
    "minimum": {
      "os": "Windows XP, Vista, 7, 8/8.1, 10",
      "processor": "2.0 Ghz",
      "memory": "2 GB RAM",
      "graphics": "1Gb Video Memory, capable of OpenGL 3.0+ support (2.1 with ARB extensions acceptable)",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "vampire-survivors": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "x64 architecture with SSE2 instruction set support",
      "memory": "1 GB RAM",
      "graphics": "DX11, DX12 capable",
      "storage": "2500 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "risk-of-rain-2": {
    "minimum": {
      "os": "Windows 7 or newer, 64-bit",
      "processor": "Intel Core i3-6100 / AMD FX-8350",
      "memory": "4 GB RAM",
      "graphics": "GTX 580 / AMD HD 7870",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 7 or newer, 64-bit",
      "processor": "Intel Core i5-4670K / AMD Ryzen 5 1500X",
      "memory": "4 GB RAM",
      "graphics": "GTX 680 / AMD HD 7970",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "enter-the-gungeon": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "Intel Core 2 Duo E6320 (2*1866) or equivalent",
      "memory": "2 GB RAM",
      "graphics": "GeForce 7600 GS (512 MB) or equivalent",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-binding-of-isaac-rebirth": {
    "minimum": {
      "os": "XP",
      "processor": "Core 2 Duo",
      "memory": "2 GB RAM",
      "graphics": "Discreet video card",
      "storage": "449 MB available space"
    },
    "recommended": {
      "os": "Windows 8 / 7 / Vista / XP",
      "processor": "2.4 GHz Quad Core 2.0 (or higher)",
      "memory": "8 GB RAM",
      "graphics": "Intel HD Graphics 4000 and higher, ATI Radeon HD-Series 4650 and higher, Nvidia GeForce 2xx-Series and up",
      "storage": "449 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "armored-core-vi-fires-of-rubicon": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790K | Intel Core i5-8400 or AMD Ryzen 7 1800X | AMD Ryzen 5 2600",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650, 4 GB or AMD Radeon RX 480, 4 GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "Intel Core i7-7700 | Intel Core i5-10400 or AMD Ryzen 7 2700X | AMD Ryzen 5 3600",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060, 6GB or AMD Radeon RX 590, 8GB or Intel Arc A750, 8GB",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dragon-ball-sparking-zero": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-9600K / AMD Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 980 / AMD Radeon RX 590 / Intel Arc A750",
      "directX": "Version 12",
      "storage": "29 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 / Windows 11",
      "processor": "Intel Core i7-9700K / AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce RTX 2060 / AMD Radeon RX Vega 64",
      "directX": "Version 12",
      "storage": "29 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "dragon-ball-z-kakarot": {
    "minimum": {
      "os": "Windows 7 SP1 64-bit",
      "processor": "Intel Core i5-2400 or AMD Phenom II X6 1100T",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 750 Ti or Radeon HD 7950",
      "directX": "Version 11",
      "storage": "36 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-3470 or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960 or Radeon R9 280X",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dragon-ball-fighterz": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "AMD FX-4350, 4.2 GHz / Intel Core i5-3470, 3.20 GHz",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD 6870, 1 GB / GeForce GTX 650 Ti, 1 GB",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "AMD Ryzen 5 1400, 3.2 GHz / Intel Core i7-3770, 3.40 GHz",
      "memory": "8 GB RAM",
      "graphics": "Radeon HD 7870, 2 GB / GeForce GTX 660, 2 GB",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "naruto-shippuden-ultimate-ninja-storm-4": {
    "minimum": {
      "os": "Windows (64bit) 7 or higher up to date",
      "processor": "Intel Core2 Duo, 3.0GHz - AMD Athlon 64 X2 Dual Core 6400+ 3.2GHz",
      "memory": "2 GB RAM",
      "graphics": "1024 MB video card",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "one-piece-pirate-warriors-4": {
    "minimum": {
      "os": "Windows 10, 64bits",
      "processor": "Intel Core i5 3450 / AMD Ryzen 3 1300X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 (2GB) / AMD Radeon HD 7870 (2GB)",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Graphics settings: All 'Low' or 'OFF'; Expected Framerate: 30 FPS @ 1280x720"
    },
    "recommended": {
      "os": "Windows 10, 64bits",
      "processor": "Intel Core i7 3770 / AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (3GB) / AMD Radeon RX 580 (4GB)",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Graphics settings: All 'High' or 'ON'; 'Character display number' only set to 'Medium'; Expected Framerate: 60 FPS @ 1920x1080"
    },
    "requirementsSource": "Steam"
  },
  "bleach-brave-souls": {
    "minimum": {
      "os": "Windows 11(64bit)",
      "processor": "Intel(R) Core(TM) i5-2520M",
      "memory": "4 GB RAM",
      "graphics": "Intel(R) HD Graphics",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 11(64bit)",
      "processor": "Intel(R) Core(TM) i5-8265U",
      "memory": "8 GB RAM",
      "graphics": "Intel(R) HD Graphics",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tekken-7": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "Intel Core i3-4160 @ 3.60GHz or equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 2GB, GTX 750Ti 2GB, or equivalent",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit OS required)",
      "processor": "Intel Core i5-4690 3.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 equivalent or higher",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tekken-8": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i5-6600K/AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1050Ti/AMD Radeon R9 380X",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "\"FPS (frame rate/second): Stable over 60\" is guaranteed and selected under the graphic settings by default when the game is launched for the first time.*Frame rate may drop when other applications are running in the background.*Please note that minimum and recommended specifications are subjected to changes without notice."
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i7-7700K/AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce RTX 2070/AMD Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "\"FPS (frame rate/second): Stable over 60\" is guaranteed and selected under the graphic settings by default when the game is launched for the first time.*Frame rate may drop when other applications are running in the background.*Please note that minimum and recommended specifications are subjected to changes without notice."
    },
    "requirementsSource": "Steam"
  },
  "street-fighter-v": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i3-4160 @ 3.60GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 480, GTX 570, GTX 670, or better",
      "directX": "Version 11",
      "additionalNotes": "Compatible with XInput and DirectInput USB devices including gamepads and arcade sticks based on Xbox 360, Xbox One, and DualShock controllers. Steam Controller also supported."
    },
    "recommended": {
      "os": "WINDOWS 7, 8, 8.1, 10 (64-BIT Required)",
      "processor": "Intel Core i5-4690K @3.50GHz or AMD FX-9370",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 or AMD Radeon R7 370",
      "directX": "Version 11",
      "additionalNotes": "Compatible with XInput and DirectInput USB devices including gamepads and arcade sticks based on Xbox 360, Xbox One, and DualShock controllers. Steam Controller also supported."
    },
    "requirementsSource": "Steam"
  },
  "street-fighter-6": {
    "minimum": {
      "os": "Windows 10 (64 bit required)",
      "processor": "Intel Core i5-7500 / AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GTX1060 (VRAM 6GB) / Radeon RX 580 (VRAM 4GB)",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "- The framerate may drop during graphic-intensive scenes. - Additional storage is required for each subsequent update."
    },
    "recommended": {
      "os": "Windows 10 (64 bit)/Windows 11 (64 bit)",
      "processor": "Intel Core i7 8700 / AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "RTX2070 / Radeon RX 5700XT",
      "directX": "Version 12",
      "storage": "60 GB available space",
      "additionalNotes": "- The framerate may drop during graphic-intensive scenes. - Additional storage is required for each subsequent update."
    },
    "requirementsSource": "Steam"
  },
  "mortal-kombat-11": {
    "minimum": {
      "os": "64-bit Windows 7 / Windows 10",
      "processor": "Intel Core i5-750, 2.66 GHz / AMD Phenom II X4 965, 3.4 GHz or AMD Ryzen 3 1200, 3.1 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or NVIDIA GeForce GTX 1050 / AMD Radeon HD 7950 or AMD Radeon R9 270",
      "directX": "Version 11"
    },
    "recommended": {
      "os": "64-bit Windows 7 / Windows 10",
      "processor": "Intel Core i5-2300, 2.8 GHz / AMD FX-6300, 3.5GHz or AMD Ryzen 5 1400, 3.2 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 or NVIDIA GeForce GTX 1060-6GB / AMD Radeon R9 290 or RX 570",
      "directX": "Version 11"
    },
    "requirementsSource": "Steam"
  },
  "mortal-kombat-1": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6600 | AMD Ryzen 3 3100 or Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1660 or AMD Radeon RX 590 or Intel Arc A750",
      "directX": "Version 12",
      "storage": "140 GB available space",
      "additionalNotes": "SSD (Preferred for full online cross-play capabilities), HDD (Supported), 1080p/Low"
    },
    "recommended": {
      "os": "Windows 10/11 64-bit",
      "processor": "Intel Core i5-8400 | AMD Ryzen 5 3600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 2080 Ti or AMD Radeon RX 5700 XT or Intel Arc A770",
      "directX": "Version 12",
      "storage": "140 GB available space",
      "additionalNotes": "SSD, 1440p/High"
    },
    "requirementsSource": "Steam"
  },
  "guilty-gear-strive": {
    "minimum": {
      "os": "Windows 8/10 (64-bit OS required)",
      "processor": "AMD FX-4350, 4.2 GHz / Intel Core i5-3450, 3.10 GHz",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD 6870, 1 GB / GeForce GTX 650 Ti, 1 GB",
      "directX": "Version 11",
      "storage": "26 GB available space"
    },
    "recommended": {
      "os": "Windows 8/10 (64-bit OS required)",
      "processor": "Intel Core i7-3770, 3.40 GHz",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 660",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "killer-instinct": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-750 @ 2.67 GHz or AMD Phenom II X4 965 @ 3.4 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 480 or AMD Radeon HD 5850",
      "directX": "Version 11",
      "storage": "48 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i5-4670K @ 3.4GHz or AMD FX-4300 @ 3.8 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or AMD Radeon HD 7950",
      "directX": "Version 11",
      "storage": "48 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "soulcalibur-vi": {
    "minimum": {
      "os": "Windows 7, 8.1, 10 (64-bit)",
      "processor": "Intel Core i3-4160 @ 3.60GHz or equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7, 8.1, 10 (64-bit)",
      "processor": "Intel Core i5-4690 3.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 or equivalent",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "for-honor": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i3-4150 | AMD FX-4300 or equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX950 / GTX1050 with 2 GB VRAM | AMD Radeon R9 270 / R9 370 / RX460 with 2 GB VRAM",
      "directX": "Version 9.0c",
      "storage": "90 GB available space",
      "additionalNotes": "Mouse and Keyboard supported. Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "recommended": {
      "os": "Windows 10, Windows 11 (64-bit versions only)",
      "processor": "Intel Core i5-7500 | AMD Ryzen 5 1400 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX1060 with 3 GB VRAM or more | AMD Radeon RX580 with 4 GB VRAM or more",
      "directX": "Version 9.0c",
      "storage": "90 GB available space",
      "additionalNotes": "Mouse and Keyboard supported. Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "rainbow-six-siege": {
    "minimum": {
      "os": "Windows 10, Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen 3 3100 / Intel i3-8100",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1650 4GB / AMD RX 5500XT 4GB / Intel ARC A380 6GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "For an up-to-date list of supported chipsets, please visit the FAQ for this game on our support website. Game contains BattleEye anti-cheat technology."
    },
    "recommended": {
      "os": "Windows 11 (64-bit versions)",
      "processor": "AMD Ryzen5 3600 / Intel i5-10400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA RTX 2060 6GB / AMD RX 6600 8GB",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "For an up-to-date list of supported chipsets, please visit the FAQ for this game on our support website. Game contains BattleEye anti-cheat technology."
    },
    "requirementsSource": "Steam"
  },
  "rainbow-six-extraction": {
    "minimum": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "AMD Ryzen 3 1200 @ 3.1 GHz, Intel Core i5-4460 @ 3.2 GHz, or better",
      "memory": "8 GB RAM",
      "graphics": "AMD RX560 (4 GB), NVIDIA GeForce GTX 960 (4 GB), or better",
      "storage": "72 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "AMD Ryzen 5 1600 @ 3.2 GHz, Intel Core i7-4790 @ 3.6 GHz, or better",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 580 (8 GB), NVIDIA GeForce GTX 1660 (6 GB), or better",
      "storage": "72 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-division-2": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "AMD FX 6350, Intel Core i5-2500K, or better (SSE 4.2 and AVX support required)",
      "memory": "8 GB RAM",
      "graphics": "AMD R9 280X (3 GB), NVIDIA GeForce GTX 780 (3 GB with Shader Model 5.0+), or better",
      "directX": "Version 11",
      "storage": "77 GB available space"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "AMD Ryzen 5 1500x, Intel Core i7-4790, or better (SSE 4.2 and AVX support required)",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 480 (4 GB), NVIDIA GeForce GTX 970 (4 GB with Shader Model 6.0+), or better",
      "directX": "Version 12",
      "storage": "77 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ghost-recon-wildlands": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400S @ 2.5 GHz or AMD FX-4320 @ 4 GHz or equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX660 / AMD R9 270X (2GB VRAM with Shader Model 5.0 or better)",
      "storage": "50 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i7- 3770@ 3.5 GHz or AMD FX-8350 @ 4 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX970/GTX 1060 or AMD R9 390/RX480 (4GB VRAM with Shader Model 5.0 or better)",
      "storage": "50 GB available space",
      "additionalNotes": "Game contains EasyAntiCheat anti-cheat technology and Denuvo anti-tamper technology."
    },
    "requirementsSource": "Steam"
  },
  "ghost-recon-breakpoint": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 3 1200 @3.1 GHz, Intel Core i5 4460 @ 3.2 GHz, or better",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon R9 280X or NVIDIA GeForce GTX 960 (4 GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "67 GB available space",
      "additionalNotes": "originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "AMD Ryzen 5 1600 @3.2 GHz, Intel Core i7 6700K @4.0 GHz, or better",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon RX 480 or NVIDIA GeForce GTX 1060 (6 GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "67 GB available space",
      "additionalNotes": "originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS"
    },
    "requirementsSource": "Steam"
  },
  "a-way-out": {
    "minimum": {
      "os": "Windows 7 64-bit, 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel core i3-2100T @ 2.5GHz/AMD FX 6100, or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650Ti 2GB, AMD Radeon HD 7750 2GB",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit, 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i5 3570K; AMD Ryzen 3 1300x or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 960; AMD R9 290 or equivalent",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "it-takes-two": {
    "minimum": {
      "os": "Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i3-2100T or AMD FX 6100",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 or AMD R7 260x",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i5 3570K or AMD Ryzen 3 1300x",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 980 or AMD R9 290X",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "split-fiction": {
    "minimum": {
      "os": "64 bit Windows 10/11",
      "processor": "Intel Core i5-6600K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 - 4GB or Radeon RX 470 - 4GB",
      "directX": "Version 12",
      "storage": "85 GB available space",
      "additionalNotes": "Resolution: 1920x1080 Native FPS: 30 Graphics Settings Preset: Low"
    },
    "recommended": {
      "os": "64 bit Windows 10/11",
      "processor": "Intel Core i7-11700k or AMD Ryzen 7 5800X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3070 - 8GB or AMD Radeon 6700 XT - 12GB",
      "directX": "Version 12",
      "storage": "85 GB available space",
      "additionalNotes": "Resolution: 2560x1440 Native FPS: 60 Graphics Settings Preset: High"
    },
    "requirementsSource": "Steam"
  },
  "unravel": {
    "minimum": {
      "os": "Windows 7, Windows 8.1, Windows 10 64-bit",
      "processor": "Intel Core 2 Duo @ 2.4GHz or AMD Athlon Phenom X2 @ 2.8Ghz AMD",
      "memory": "4 GB RAM",
      "graphics": "GeForce 450GT or Radeon HD 5750 or better, with 512Mb or greater",
      "directX": "Version 11"
    },
    "requirementsSource": "Steam"
  },
  "unravel-two": {
    "minimum": {
      "os": "Windows 7 64-bit, 8.1 64-bit OR Windows 10 64-bit",
      "processor": "Intel i3 2120 @ 3.3GHz OR AMD FX 4350 @ 4.2 GHz",
      "memory": "4 GB RAM",
      "graphics": "ATI Radeon R7 250X OR Nvidia GTX 650Ti",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit, 8.1 64-bit OR Windows 10 64-bit",
      "processor": "Intel i5 2300 @ 2.8GHz OR AMD FX 6100 @ 3.3 GHz",
      "memory": "6 GB RAM",
      "graphics": "ATI Radeon R9 270 OR Nvidia GTX 670",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sea-of-solitude": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Phenom II X4 965 or Equivalent/ i3 2120 or Equivalent",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD 7850 or Equivalent/ GeForce GTX 660 or Equivalent",
      "directX": "Version 11",
      "storage": "2 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Ryzen 3 1300X or Equivalent/ Intel i5 4690K or Equivalent",
      "memory": "16 GB RAM",
      "graphics": "Radeon R9 290 or Equivalent/ GeForce GTX 960 or Equivalent",
      "directX": "Version 11",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "plants-vs-zombies-garden-warfare-2": {
    "minimum": {
      "os": "Windows 7 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Phenom X4 9850 or better, i5 650 or better",
      "memory": "4 GB RAM",
      "graphics": "Radeon HD 7730 or better, GeForce GT 640 or better",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "192 KBPS or faster internet connection"
    },
    "recommended": {
      "os": "64-bit Windows 10 or later",
      "processor": "Intel i5 6600 or equivalent, i5 6600 or better",
      "memory": "16 GB RAM",
      "graphics": "Radeon R9 290 or better, GeForce GTX 97 or better",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "512 KBPS or faster internet connection"
    },
    "requirementsSource": "Steam"
  },
  "plants-vs-zombies-battle-for-neighborville": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "AMD: FX-4350 or Equivalent/ Intel: i3-3220 or Equivalent",
      "memory": "4 GB RAM",
      "graphics": "AMD: Radeon HD 7730 or Equivalent/ NVIDIA: GeForce GT 640 or Equivalent",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "AMD: FX-6100 or Equivalent/ Intel: i5-3570 or Equivalent",
      "memory": "8 GB RAM",
      "graphics": "AMD: Radeon R9 285 or Equivalent/ NVIDIA: GeForce GTX 970 or Equivalent",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlefield-hardline": {
    "minimum": {
      "os": "64-bit (with KB971512 update)",
      "processor": "Athlon II/Phenom II 2.8 GHz, Intel Core I3/I5 2.4GHz",
      "memory": "4 GB RAM",
      "graphics": "ATI 5770 with 1GB VRAM or better/Nvidia GTX260 with 896MB VRAM or better",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 8 64-bit (with KB971512 update)",
      "processor": "Intel Quad-Core CPU, AMD Six-Core CPU",
      "memory": "8 GB RAM",
      "graphics": "AMD 290, Nvidia GTX760",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "diablo-ii-resurrected": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3-3250/AMD FX-4350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 660/AMD Radeon HD 7850",
      "storage": "43 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-9600k/AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060/AMD Radeon RX 5500 XT",
      "storage": "43 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "diablo-iv": {
    "minimum": {
      "os": "64-bit Windows 10 version 1909 or newer",
      "processor": "Intel Core i5-2500K / AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 / AMD Radeon R9 280 / Intel Arc A380",
      "directX": "Version 12",
      "storage": "90 GB available space SSD"
    },
    "recommended": {
      "os": "64-bit Windows 10 version 1909 or newer",
      "processor": "Intel Core i5-4670K / AMD Ryzen 1300X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 / AMD Radeon RX 470 / Intel Arc A750",
      "directX": "Version 12",
      "storage": "90 GB available space SSD"
    },
    "requirementsSource": "Official publisher"
  },
  "sea-of-thieves": {
    "minimum": {
      "os": "Windows 10 version 18362.0 or higher",
      "processor": "Intel i3 4170 @ 3.7 GHz or AMD FX-6300 @ 3.5 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 or AMD Radeon R9 270",
      "directX": "Version 11",
      "storage": "100 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i7 4790 @4Ghz - AMD Ryzen 5 1600 @3.6Ghz",
      "memory": "16 GB RAM",
      "graphics": "Nvidia Geforce GTX 1080ti - AMD Radeon Rx Vega 64 - Intel A750",
      "directX": "Version 12",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "grounded": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i3-3225",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTX 650 Ti",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 11 64bit",
      "processor": "Intel Core i7-7700K or Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 6GB or Radeon RX 470",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "grounded-2": {
    "minimum": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 2600 / Intel i5-8400",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 5700 / Nvidia GTX 1070 / Intel Arc A580",
      "directX": "Version 12",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11 with updates",
      "processor": "AMD Ryzen 5 5600X / Intel i7-10700K",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 6800 XT / Nvidia RTX 3080",
      "directX": "Version 12",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "deep-rock-galactic": {
    "minimum": {
      "os": "Windows 7 64 Bit",
      "processor": "Intel i5, 3rd gen (or equivalent)",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 Bit",
      "processor": "Intel i5, 7th gen (or equivalent)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA 970 / AMD Radeon 290",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "killing-floor-2": {
    "minimum": {
      "os": "Win7 64-bit, Win8/8.1 64-bit",
      "processor": "Core 2 Duo E8200 2.66GHz or Phenom II X2 545",
      "memory": "3 GB RAM",
      "graphics": "GeForce GTS 250 or Radeon HD 4830",
      "directX": "Version 10",
      "storage": "80 GB available space",
      "additionalNotes": "UNSUPPORTED HARDWARE: IntelHD Integrated Graphics Chips, 32-bit Operating Systems, NVIDIA FleX features require a GeForce GTX 770 or higher (GeForce GTX 980 recommended)"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Core 2 Quad Q9550 2.83GHz or Phenom II X4 955",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 560 or Radeon HD 6950",
      "directX": "Version 11",
      "storage": "100 GB available space",
      "additionalNotes": "NVIDIA FleX features require a GeForce GTX 770 or higher (GeForce GTX 980 recommended)"
    },
    "requirementsSource": "Steam"
  },
  "killing-floor-3": {
    "minimum": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 5 2600 or Intel Core i7-4790",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060, AMD Radeon RX 480 or or Intel Arc A580 (6 GB Video RAM required)",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "AMD Ryzen 7 7700X or Intel Core i7-12700K",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX 6750 XT, GeForce RTX 3060 or Intel Arc A770 (8 GB of Video RAM Recommended)",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "payday-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "2 GHz Intel Dual Core 64-bit Processor",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA & AMD (1GB VRAM)",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "Requires a CPU which supports the SSE4.1 instruction set"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "2.3 GHz Intel Quad Core 64-bit Processor",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA & AMD (2GB VRAM)",
      "directX": "Version 11",
      "storage": "32 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "payday-3": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-9400F",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1650 (4 GB) or AMD Radeon RX 580 (4GB)",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i7-9700K",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1080 (8GB) or AMD RX VEGA 56",
      "directX": "Version 12",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "left-4-dead": {
    "minimum": {
      "processor": "Pentium 4 3.0GHz",
      "memory": "1 GB",
      "graphics": "128 MB, Shader model 2.0, ATI 9600, NVidia 6600 or better",
      "storage": "At least 7.5 GB of free space"
    },
    "recommended": {
      "processor": "Intel core 2 duo 2.4GHz",
      "memory": "1 GB",
      "graphics": "Shader model 3.0, NVidia 7600, ATI X1600 or better"
    },
    "requirementsSource": "Steam"
  },
  "back-4-blood": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-6600 (3.3 GHz) OR AMD Ryzen 5 2600 (3.4 GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050 Ti OR AMD Radeon RX 570",
      "directX": "Version 12",
      "storage": "40 GB available space",
      "additionalNotes": "1080p / 60fps / Low Quality Settings"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-8400 (2.8 GHz) OR AMD Ryzen 7 1800X (3.6 GHz)",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 OR AMD Radeon RX 590",
      "directX": "Version 12",
      "storage": "40 GB available space",
      "additionalNotes": "1080p / 60fps / High Quality Settings"
    },
    "requirementsSource": "Steam"
  },
  "world-war-z-aftermath": {
    "minimum": {
      "os": "Windows 7",
      "processor": "AMD A10-5700 / Intel Core i3-3220",
      "memory": "8 GB RAM",
      "graphics": "AMD R7-240 / GForce 650Ti / Intel 630",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "AMD Ryzen 5 2400G / Intel core i7-3970",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon R9 280 / Nvidia GeForce GTX 960",
      "directX": "Version 11",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "warhammer-vermintide-2": {
    "minimum": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i5-2300 @ 2.80 GHz / AMD FX-4350 @ 4.2 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 or AMD Radeon HD 5870",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10",
      "processor": "Intel Core i7- 3770 @ 3.5 GHz or AMD FX-8350 @ 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970/1060 or ATI Radeon R9 series",
      "directX": "Version 12",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "warhammer-40-000-darktide": {
    "minimum": {
      "os": "Windows 10 (64 bit) / Windows 11 (64 bit)",
      "processor": "Intel i5-6600 (3.30GHz) OR AMD Ryzen 2400G (3.6 GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 OR AMD Radeon RX 570",
      "directX": "Version 12",
      "storage": "72 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit) / Windows 11 (64 bit)",
      "processor": "Intel i7-9700K (3.70GHz) OR AMD Ryzen 5 3600 (4.2GHz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 / RTX 2060 OR AMD Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "72 GB available space",
      "additionalNotes": "An SSD storage device is highly recommended"
    },
    "requirementsSource": "Steam"
  },
  "helldivers": {
    "minimum": {
      "os": "Windows Vista / Windows 7",
      "processor": "2.4GHz Dual Core",
      "memory": "4 GB RAM",
      "graphics": "512 MB NVIDIA GeForce 9800 / ATI Radeon HD 2600 XT",
      "directX": "Version 10",
      "storage": "7 GB available space"
    },
    "recommended": {
      "os": "Windows Vista / Windows 7",
      "processor": "2.4GHz Dual Core",
      "memory": "4 GB RAM",
      "graphics": "1 GB NVIDIA 460 / AMD Radeon 5870",
      "directX": "Version 10",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "gtfo": {
    "minimum": {
      "os": "Windows 7 64-Bit or later",
      "processor": "Intel Core i5 2500K or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GT 1030 or Radeon HD 7850",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Low Settings"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i7-7700 or AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or Radeon RX 5500 XT",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Medium Settings"
    },
    "requirementsSource": "Steam"
  },
  "ready-or-not": {
    "minimum": {
      "os": "Windows 10, Windows 11",
      "processor": "Intel Core i5-4430 / AMD FX-6300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 2GB / AMD Radeon R7 370 2GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 10, 64-bit Windows 11",
      "processor": "AMD Ryzen 5-1600 / Intel Core i5-7600K",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or better",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "insurgency-sandstorm": {
    "minimum": {
      "os": "Windows 10/11 (64 bits)",
      "processor": "Intel Core i5-4440 (3.10GHz)/AMD FX-6300 (3.50GHz)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760/AMD Radeon HD 7970",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11 (64 bits)",
      "processor": "Intel Core i7-8700 (3.20GHz)/AMD Ryzen 7 2700 (3.20GHz)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 980/AMD Radeon R9 390X",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "SSD is recommended."
    },
    "requirementsSource": "Steam"
  },
  "squad": {
    "minimum": {
      "os": "Windows 10 (x64)",
      "processor": "Intel Core i5-8400, AMD Ryzen 3600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB, AMD Radeon RX 580 with at least 6GB of VRAM",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "A teamwork oriented mindset"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i5-12400, AMD Ryzen 5600",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce RTX 3060, AMD Radeon RX 6600 XT",
      "directX": "Version 12",
      "storage": "65 GB available space",
      "additionalNotes": "A microphone"
    },
    "requirementsSource": "Steam"
  },
  "arma-3": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel Core quad-core or AMD Athlon quad-core",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD Radeon HD 7850 or Intel HD Graphics 4000, with 1 GB video memory",
      "directX": "10",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 / 11 (64-bit)",
      "processor": "Intel Core i7-7700K or AMD Ryzen 3 3300X or better",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580, with 6 GB VRAM, or better",
      "directX": "11",
      "storage": "80 GB available space (SSD)"
    },
    "requirementsSource": "Steam"
  },
  "arma-reforger": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4460 / AMD FX-4300",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650 Super or AMD Radeon RX 5300",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "Internet connection and DirectX 12 compatible PC required."
    },
    "recommended": {
      "os": "Windows 10/11 64-bit",
      "processor": "Intel Core i7-6700 or AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 or AMD Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "Internet connection and DirectX 12 compatible PC required."
    },
    "requirementsSource": "Steam"
  },
  "payday-the-heist": {
    "minimum": {
      "os": "Windows XP, Vista, 7",
      "processor": "Intel Pentium 4 3 GHz / AMD Athlon XP 3400+",
      "memory": "1 GB RAM",
      "graphics": "NVIDIA GeForce 7800 GTX / ATI Radeon X1900",
      "directX": "Version 9.0c",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows XP, Vista, 7",
      "processor": "Intel Core 2 Duo / AMD Athlon X2",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce GTX 260 / ATI Radeon HD 4850",
      "directX": "Version 9.0c",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "killing-floor": {
    "minimum": {
      "os": "Windows XP/Vista",
      "processor": "1.2 GHZ or Equivalent",
      "memory": "1 GB RAM",
      "graphics": "64 MB DX9 Compliant",
      "storage": "2 GB free hard drive space"
    },
    "recommended": {
      "os": "Windows XP/Vista",
      "processor": "2.4 GHZ or Equivalent",
      "memory": "2 GB RAM",
      "graphics": "128 MB DX9 Compliant with PS 2.0 support",
      "storage": "2 GB free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "warhammer-40-000-space-marine": {
    "minimum": {
      "os": "Windows XP SP3, Windows Vista SP1, Windows 7",
      "processor": "2.0Ghz Dual core CPU (any Core 2 Duo or AMD X2 or better)",
      "memory": "1GB (XP), 2GB (Vista), 2GB (Windows 7)",
      "graphics": "256MB Video Card using Shader Model 3 (Nvidia GeForce 8800GT, AMD Radeon 3850 and above)",
      "directX": "9.0c",
      "storage": "20 GB space free (10 GB free after install)"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Any Quad-core Intel or AMD Processor",
      "memory": "1GB (XP), 2GB (Vista), 2GB (Windows 7)",
      "graphics": "512MB Video Card using Shader Model 3 (Performance equivalent to an AMD Radeon 5750 or better)",
      "directX": "9.0c",
      "storage": "20 GB space free (10 GB free after install)"
    },
    "requirementsSource": "Steam"
  },
  "warhammer-40-000-space-marine-2": {
    "minimum": {
      "os": "Windows 10 (1903 min)/11 64-bit",
      "processor": "AMD Ryzen 5 2600X / Intel Core i5-8600K",
      "memory": "8 GB RAM",
      "graphics": "6 GB VRAM, AMD Radeon RX 580 / Nvidia GeForce GTX 1060",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "SSD required. 30 FPS in 1920x1080 with \"Low\" preset."
    },
    "recommended": {
      "os": "Windows 10 (1903 min)/11 64-bit",
      "processor": "AMD Ryzen 7 5800X / Intel Core i7-12700",
      "memory": "16 GB RAM",
      "graphics": "8 GB VRAM, AMD Radeon RX 6800 XT / Nvidia GeForce RTX 3070",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "SSD required. 60 FPS in 1920x1080 with the \"Ultra\" preset."
    },
    "requirementsSource": "Steam"
  },
  "green-hell": {
    "minimum": {
      "os": "Windows 7/8/10 64-bit",
      "processor": "3.2 GHz Dual Core Processor",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 660, Radeon RX 460 or equivalent with 2 GB of video RAM",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 64-bit",
      "processor": "3.2 GHz Dual Core Processor",
      "memory": "8 GB RAM",
      "graphics": "GeForce 970, Radeon RX 580 or equivalent with 4GB of video RAM",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "conan-exiles": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "AMD Ryzen 5 3600 or Intel Core i5-10400F",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650 or Radeon RX 580",
      "directX": "Version 11",
      "storage": "115 GB available space"
    },
    "recommended": {
      "os": "Windows 11 64bit",
      "processor": "AMD Ryzen 7 5600X or Intel Core i7-11700F",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 3060 or AMD Radeon RX 6700 or Intel Arc A750",
      "directX": "Version 11",
      "storage": "115 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "scum": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-4430 / AMD FX-6300",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 480 4GB",
      "directX": "Version 11",
      "storage": "80 GB available space",
      "additionalNotes": "SSD Required"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-6600K / AMD Ryzen 5 1600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "SSD Required"
    },
    "requirementsSource": "Steam"
  },
  "the-long-dark": {
    "minimum": {
      "os": "Windows 8",
      "processor": "Dual-Core Intel i5 CPU @ 2GHz+",
      "memory": "4 GB RAM",
      "graphics": "Intel 4xxx Series w/ 512MB VRAM or better",
      "storage": "7 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel i7 CPU @ 2.6GHz or higher",
      "memory": "8 GB RAM",
      "graphics": "nVidia GTX 555 w/ 1GB VRAM or better",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dont-starve": {
    "minimum": {
      "os": "Windows XP/Vista/Windows 7/Windows 8",
      "processor": "1.7+ GHz or better",
      "memory": "1+ gigs of RAM GB RAM",
      "graphics": "Radeon HD5450 or better; 256 MB or higher",
      "directX": "9.0c",
      "storage": "500 MB HD space"
    },
    "requirementsSource": "Steam"
  },
  "astroneer": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "X64 Dual Core CPU, 2+ GHz",
      "memory": "4 GB RAM",
      "graphics": "Discrete Non Mobile GPU with 1 GB Ram",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "Internet connection required for online multiplayer"
    },
    "recommended": {
      "os": "Windows 11 (64-bit)",
      "processor": "X64 Quad Core CPU, 3+ GHz",
      "memory": "8 GB RAM",
      "graphics": "Discrete Non Mobile GPU with 2 GB RAM",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "smalland-survive-the-wilds": {
    "minimum": {
      "os": "Windows 7 SP1",
      "processor": "Intel(R) Core(TM) i5-9400 CPU @ 2.90GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1650 or equivalent",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "Connecting to Epic EOS is required for online multiplayer"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel(R) Core(TM) i7-9700 CPU @ 3.00GHz or equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 or equivalent",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "1080p 60 fps on Ultra settings"
    },
    "requirementsSource": "Steam"
  },
  "icarus": {
    "minimum": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel i5 8400",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB",
      "directX": "Version 11",
      "storage": "70 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions)",
      "processor": "Intel i7-9700",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA RTX 3060ti",
      "directX": "Version 11",
      "storage": "70 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "satisfactory": {
    "minimum": {
      "os": "Windows 10 or later (64-Bit)",
      "processor": "i5-3570 3.4 GHz 4 Core",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1650/GTX 1050-ti, or AMD RX 470/RX 570, or equivalent performance & VRAM",
      "storage": "20 GB available space",
      "additionalNotes": "Internet connection required for multiplayer."
    },
    "recommended": {
      "os": "Windows 11 or later (64-Bit)",
      "processor": "Ryzen 5 5600X or i5-12400 or equivalent performance, 6 physical cores minimum",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2070 or RX 5700, or equivalent performance & VRAM",
      "storage": "20 GB available space",
      "additionalNotes": "Internet connection required for multiplayer."
    },
    "requirementsSource": "Steam"
  },
  "factorio": {
    "minimum": {
      "os": "Windows 11, 10",
      "processor": "Quad core 3Ghz+",
      "memory": "8 GB RAM",
      "graphics": "DirectX 11 capable GPU with 1GB VRAM - GeForce GTX 750 Ti, Radeon R7 360 or Intel UHD Graphics 730",
      "directX": "Version 11",
      "storage": "5 GB available space",
      "additionalNotes": "Normal sprite resolution, Low quality compression, 1080p resolution"
    },
    "recommended": {
      "os": "Windows 11, 10",
      "processor": "Quad core 4Ghz+ from 2020 or newer",
      "memory": "16 GB RAM",
      "graphics": "DirectX 11 capable GPU with 4 GB VRAM - GeForce GTX 1050 Ti, Radeon RX 570, Intel Arc",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "High sprite resolution, High quality compression"
    },
    "requirementsSource": "Steam"
  },
  "dyson-sphere-program": {
    "minimum": {
      "os": "Windows 7(64-Bit)",
      "processor": "i3-530 2.93GHZ 2 Core",
      "memory": "8 GB RAM",
      "graphics": "Dedicated graphics card, GTX 750 Ti 2GB",
      "directX": "Version 11",
      "storage": "5 GB available space",
      "additionalNotes": "GPU must support Shader Model 5.0"
    },
    "recommended": {
      "os": "Windows 10(64-Bit)",
      "processor": "i9 11900KF8 Core",
      "memory": "32 GB RAM",
      "graphics": "Dedicated graphics card, GTX 2070",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "GPU must support Shader Model 5.0. Display Resolution 1080p +"
    },
    "requirementsSource": "Steam"
  },
  "starbound": {
    "minimum": {
      "os": "Windows XP or later",
      "processor": "Core 2 Duo",
      "memory": "2 GB RAM",
      "graphics": "256 MB graphics memory and directx 9.0c compatible gpu",
      "directX": "Version 9.0c",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows XP or later",
      "processor": "Core i3",
      "memory": "4 GB RAM",
      "graphics": "Discrete GPU capable of directx 9.0c",
      "directX": "Version 9.0c",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "core-keeper": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-2300 / AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 460 / Radeon HD 5850"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-8400 / AMD Ryzen 7 2700X",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 Ti / Radeon R9 280X"
    },
    "requirementsSource": "Steam"
  },
  "no-mans-sky": {
    "minimum": {
      "os": "Windows 10/11 (64-bit versions)",
      "processor": "Intel Core i3",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 3GB, AMD RX 470 4GB, Intel UHD graphics 630",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-planet-crafter": {
    "minimum": {
      "os": "Windows 10 - 64-bit",
      "processor": "Intel Core2 Duo 2.4GHz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "3GB VRAM",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 11 - 64-bit",
      "processor": "Intel HD Graphics 5000 or better, OpenGL Support required",
      "memory": "8 GB RAM",
      "graphics": "6GB VRAM",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "empyrion-galactic-survival": {
    "minimum": {
      "os": "Windows 10 / 11, 64-bit system required",
      "processor": "Dual-Core Processor 2.5 GHz or better",
      "memory": "10 GB RAM",
      "graphics": "AMD RX 550 / NVIDIA GTX 1050 (min. 2 GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "SSD is highly recommended"
    },
    "recommended": {
      "os": "Windows 10 / 11, 64-bit system required",
      "processor": "Quad-Core 3 GHz or better",
      "memory": "16 GB RAM",
      "graphics": "AMD Vega 56 / NVIDIA GTX 1660 Ti (min. 4 GB VRAM)",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "SSD is highly recommended"
    },
    "requirementsSource": "Steam"
  },
  "space-engineers": {
    "minimum": {
      "os": "Microsoft Windows 10 (latest SP) 64-bit",
      "processor": "Intel i5 @ 3.0 GHz or higher (or AMD equivalent)",
      "memory": "8 GB RAM",
      "graphics": "Geforce 750/Radeon R9 270X or higher",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "No internet connection needed for single player, but for multiplayer we recommend 5Mbit/s or more"
    },
    "recommended": {
      "os": "Microsoft Windows 10 (latest SP) 64-bit",
      "processor": "Intel Quad Core i7 @ 4.5 GHz or higher (or AMD equivalent)",
      "memory": "16 GB RAM",
      "graphics": "Geforce 1070 GTX / Radeon RX Vega 56 or higher",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "No internet connection needed for single player, but for multiplayer we recommend 5Mbit/s or more"
    },
    "requirementsSource": "Steam"
  },
  "kerbal-space-program": {
    "minimum": {
      "os": "Windows 7 SP1+",
      "processor": "Core 2 Duo 2.0 Ghz",
      "memory": "4 GB RAM",
      "graphics": "DX10 (SM 4.0) capable, 512MB VRAM",
      "storage": "3 GB HD space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Core i5",
      "memory": "8 GB RAM",
      "graphics": "DX10 (SM 4.0) capable, 1GB VRAM",
      "storage": "4 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "kerbal-space-program-2": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Athlon X4 845 @3.5 GHz or Intel Core i5 6400 @ 2.7 GHz",
      "memory": "12 GB RAM",
      "graphics": "nVidia RTX 2060 w/ 6GB VRAM, nVidia GTX 1070 Ti w/8GB VRAM, AMD Radeon 5600XT w/ 6GB VRAM",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i5-11500 @ 2.7GHz or AMD Ryzen 5 3600 6-Core @ 3.6GHz",
      "memory": "16 GB RAM",
      "graphics": "nVidia GeForce RTX 3080 or AMD Radeon RX 6800 XT",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "goat-simulator": {
    "minimum": {
      "os": "Windows Vista",
      "processor": "2.0 GHz Dual Core Processor",
      "memory": "2 GB RAM",
      "graphics": "Shader Model 3.0, 256 MB VRAM",
      "directX": "Version 9.0c",
      "storage": "2 GB available space"
    },
    "recommended": {
      "os": "Windows 7 or 8",
      "processor": "2.0 GHz Quad Core Processor",
      "memory": "4 GB RAM",
      "graphics": "Shader Model 3.0, 512 MB VRAM",
      "directX": "Version 9.0c",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "goat-simulator-3": {
    "minimum": {
      "os": "Windows 10",
      "processor": "i5 4690k",
      "memory": "8 GB RAM",
      "graphics": "GTX 1050 Ti (4GB VRAM)",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "i5 9400F",
      "memory": "16 GB RAM",
      "graphics": "GTX 1070 (8GB VRAM)",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "human-fall-flat": {
    "minimum": {
      "os": "Windows XP/Vista/7/8/8.1/10 x86 and x64",
      "processor": "Intel Core2 Duo E6750 (2 * 2660) or equivalent | AMD Athlon 64 X2 Dual Core 6000+ (2 * 3000) or equivalent",
      "memory": "1024 MB RAM",
      "graphics": "GeForce GT 740 (2048 MB) or equivalent | Radeon HD 5770 (1024 MB)",
      "storage": "500 MB available space"
    },
    "recommended": {
      "os": "Windows XP/Vista/7/8/8.1/10 x86 and x64",
      "processor": "Intel Core2 Quad Q9300 (4 * 2500) or equivalent | AMD A10-5800K APU (4*3800) or equivalent",
      "memory": "2048 MB RAM",
      "graphics": "GeForce GTX 460 (1024 MB) or equivalent | Radeon HD 7770 (1024 MB)",
      "storage": "500 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "gang-beasts": {
    "minimum": {
      "os": "Windows 7",
      "processor": "2nd generation Core i3, AMD A6, or higher",
      "memory": "4 GB RAM",
      "graphics": "Nvidia 8800 GT, AMD 5670, Intel HD 3000",
      "storage": "2 GB available space",
      "additionalNotes": "DirectX 10 or higher"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Core i5",
      "memory": "8 GB RAM",
      "graphics": "SM4 1GB VRAM",
      "storage": "2 GB available space",
      "additionalNotes": "DirectX 10 or higher"
    },
    "requirementsSource": "Steam"
  },
  "totally-accurate-battle-simulator": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5-2400 @ 3.1 GHz or AMD FX-6300 @ 3.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 670 or AMD R9 270 (2GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 10",
      "storage": "4 GB available space",
      "additionalNotes": "Only runs on 64 bit systems"
    },
    "recommended": {
      "os": "Win 10",
      "processor": "Intel Core i7-4770 @ 3.4 GHz or AMD Ryzen 5 1600 @ 3.2 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD R9 290X (4GB VRAM with Shader Model 5.0 or better)",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Only runs on 64 bit systems"
    },
    "requirementsSource": "Steam"
  },
  "teardown": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Quad Core CPU",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or similar. 4 Gb VRAM.",
      "storage": "12 GB available space",
      "additionalNotes": "Integrated graphics cards not supported."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7 or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1080 or similar. 4 Gb VRAM.",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "besiege": {
    "minimum": {
      "os": "Windows XP 64bit (latest SP)",
      "processor": "2.2Ghz Dual Core",
      "memory": "4 GB RAM",
      "graphics": "1 GB Dedicated VRAM",
      "directX": "Version 9.0c",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "4Ghz Quad Core",
      "memory": "8 GB RAM",
      "graphics": "3 GB Dedicated VRAM",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "scrap-mechanic": {
    "minimum": {
      "os": "Windows 10 (64-bit) or later",
      "processor": "Intel Core i5-1235U or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Intel Iris Xe Graphics or equivalent",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i5-12500, AMD Ryzen 5 5600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 3060 (12 GB VRAM), AMD RX 6700 XT (12 GB VRAM)",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "trailmakers": {
    "minimum": {
      "os": "Windows 10 64 Bit 20H1",
      "processor": "i5-4440 (3.1 GHz quad-core)",
      "memory": "8 GB RAM",
      "graphics": "GTX 660",
      "directX": "Version 11",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 Bit 20H1",
      "processor": "i7-7700K",
      "memory": "16 GB RAM",
      "graphics": "GTX 1080",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "brick-rigs": {
    "minimum": {
      "os": "Windows 10/11 (64-bit)",
      "processor": "Intel Core i5-7300U 3.5 GHz, AMD Ryzen 3 3300U or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 960, AMD R9 280 or equivalent",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "people-playground": {
    "minimum": {
      "os": "Windows 7 SP2+",
      "processor": "2 GHz",
      "memory": "4 GB RAM",
      "graphics": "Graphics card with DX10 (shader model 4.0) capabilities",
      "directX": "Version 10",
      "storage": "350 MB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "3 GHz",
      "memory": "8 GB RAM",
      "graphics": "Graphics card with DX10 (shader model 4.0) capabilities",
      "directX": "Version 12",
      "storage": "1 GB available space",
      "additionalNotes": "This game offers enough freedom to be able to slow down any computer. The better your processor, the more you can do."
    },
    "requirementsSource": "Steam"
  },
  "universe-sandbox": {
    "minimum": {
      "os": "Windows 10 21H1+ (64-bit, x86)",
      "processor": "1.6 GHz dual-core",
      "memory": "4 GB RAM",
      "graphics": "4 GB Video Memory†, Shader Model 6.0",
      "directX": "Version 12",
      "storage": "4 GB available space",
      "additionalNotes": "† Laptops or other computers that use integrated graphics (rather than dedicated graphics hardware) may see issues with Universe Sandbox even if they meet the video memory requirement. Dedicated video hardware is recommended."
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "3.6 GHz quad-core",
      "memory": "8 GB RAM",
      "graphics": "8+ GB Video Memory",
      "directX": "Version 12"
    },
    "requirementsSource": "Steam"
  },
  "car-mechanic-simulator-2021": {
    "minimum": {
      "os": "Windows(64-bit) 8.1 / 10",
      "processor": "Intel Core i5 4690 / AMD Ryzen 5 1500X",
      "memory": "8 GB RAM",
      "graphics": "NVidia GeForce GTX 760 2GB",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "GAME DOES NOT SUPPORT Intel Integrated Graphics Cards"
    },
    "recommended": {
      "os": "Windows(64-bit) 8.1 / 10",
      "processor": "Intel Core i5 6600K / AMD Ryzen 7 1700X",
      "memory": "16 GB RAM",
      "graphics": "NVidia GeForce GTX 1070 8GB",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "GAME DOES NOT SUPPORT Intel Integrated Graphics Cards"
    },
    "requirementsSource": "Steam"
  },
  "cooking-simulator": {
    "minimum": {
      "os": "Windows 7 x64",
      "processor": "i5 3550 / FX-8350",
      "memory": "6 GB RAM",
      "graphics": "GTX 660Ti 3GB / R9 270X 4GB",
      "directX": "Version 9.0c",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "i5 4570 / Ryzen 7 1700x",
      "memory": "16 GB RAM",
      "graphics": "GTX 1060 6GB / RX 480 GB 8GB",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "gas-station-simulator": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i3 3.0 GHz or Ryzen 3xxx",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 960 4GB VRAM",
      "directX": "Version 11",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 11 64-bit",
      "processor": "Intel Core i5 (recent generation)",
      "memory": "16 GB RAM",
      "graphics": "NVidia GeForce GTX 1070 or better 6GB VRAM",
      "directX": "Version 12",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "thief-simulator": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5",
      "memory": "8 GB RAM",
      "graphics": "NVidia GeForce GTX 750",
      "directX": "Version 10",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7",
      "memory": "8 GB RAM",
      "graphics": "NVidia GeForce GTX 1050",
      "directX": "Version 10",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "police-simulator-patrol-officers": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i3-2120 or higher",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (2 GB VRAM) or higher",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i7-4790 or higher",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 (6 GB VRAM) or higher",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "bus-simulator-21-next-stop": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i3-2120 / AMD Phenom II X4 830 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (2GB VRAM) / AMD Radeon R9 280 (2GB VRAM) or higher",
      "directX": "Version 12",
      "storage": "18 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i5-4440 / AMD FC-8140 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 (8GB VRAM) / AMD Radeon RX Vega 56 (8GB VRAM) or higher",
      "directX": "Version 12",
      "storage": "18 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "train-sim-world-5": {
    "minimum": {
      "os": "64-bit Windows 8.1, 10 or Windows 11",
      "processor": "Intel Core i5-4690 @ 3.5 GHz or AMD Ryzen 5 1500X @ 3.7 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon RX 460 with 2 GB VRAM or more",
      "directX": "Version 10",
      "storage": "35 GB available space",
      "additionalNotes": "Requires mouse and keyboard or Xbox Controller"
    },
    "recommended": {
      "os": "64-bit Windows 8.1, 10 or Windows 11",
      "processor": "Intel Core i5-9600K @ 3.7 GHz or AMD Ryzen 5 3600 @ 3.6 GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 6 GB or AMD Radeon RX 5700 with 8 GB VRAM or more",
      "directX": "Version 10",
      "storage": "80 GB available space",
      "additionalNotes": "Requires mouse and keyboard or Xbox Controller"
    },
    "requirementsSource": "Steam"
  },
  "two-point-hospital": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i3 6100 or AMD FX-4350",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA Geforce GT 1030, 2GB (Legacy: NVIDIA GeForce GTX 460), AMD RX550, 2GB (Legacy: AMD Radeon HD 6850), Integrated: Intel HD Graphics 630",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 6600 or AMD Ryzen 1600x",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce GTX 1060, 3 GB (Legacy: NVIDIA Geforce GTX 780, 4GB) or AMD RX 580, 4 GB (Legacy: AMD R9 290X, 4GB)",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "two-point-campus": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i3 6100 or AMD FX-4350",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA Geforce GT 1030, 2GB (Legacy: NVIDIA GeForce GTX 460), AMD RX550, 2GB (Legacy: AMD Radeon HD 6850), Integrated: Intel HD Graphics 630",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 6600 or AMD Ryzen 1600x",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA Geforce GTX 1060, 3 GB (Legacy: NVIDIA Geforce GTX 780, 4GB) or AMD RX 580, 4 GB (Legacy: AMD R9 290X, 4GB)",
      "directX": "Version 11",
      "storage": "6 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "rimworld": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Core 2 Duo",
      "memory": "4 GB RAM",
      "graphics": "Intel HD Graphics 4000 or other shader model 4.0",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "oxygen-not-included": {
    "minimum": {
      "os": "Windows 10 version 21H1 or later",
      "processor": "Dual Core 2 GHz",
      "memory": "8 GB RAM",
      "graphics": "Intel HD 4600 (AMD or NVIDIA equivalent)",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel Core i7-8700K or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Dedicated graphic card with 2GB VRAM",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "prison-architect": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel Core2 Duo 2.4Ghz or Higher / AMD 3Ghz or Higher",
      "memory": "6 GB RAM",
      "graphics": "Nvidia 8600 / Radeon equivalent (2009 era)",
      "storage": "400 MB HD space"
    },
    "requirementsSource": "Steam"
  },
  "civilization-v": {
    "minimum": {
      "os": "Windows Vista SP2/ Windows 7",
      "processor": "Intel Core 2 Duo 1.8 GHz or AMD Athlon X2 64 2.0 GHz",
      "memory": "2GB RAM",
      "graphics": "256 MB ATI HD2600 XT or better, 256 MB nVidia 7900 GS or better, or Core i3 or better integrated graphics",
      "directX": "DirectX version 9.0c",
      "storage": "8 GB Free"
    },
    "recommended": {
      "os": "Windows Vista SP2/ Windows 7",
      "processor": "1.8 GHz Quad Core CPU",
      "memory": "4 GB RAM",
      "graphics": "512 MB ATI 4800 series or better, 512 MB nVidia 9800 series or better",
      "directX": "DirectX version 11",
      "storage": "8 GB Free"
    },
    "requirementsSource": "Steam"
  },
  "age-of-empires-iii-definitive-edition": {
    "minimum": {
      "os": "Windows 10 version 18362.0 or higher",
      "processor": "Intel i3-2105 @ 3.1GHz or AMD Phenom II X4 973 with an average CPU Passmark score of 1830 or better",
      "memory": "8 GB RAM",
      "graphics": "GeForce GT 430, Radeon HD 5570, or Intel HD 4400 with an average Passmark G3D Mark of 570 or better @720p",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "2 GB VRAM"
    },
    "recommended": {
      "os": "Windows 10 version 18362.0 or higher",
      "processor": "Intel i5-3300 @ 3.0GHz or AMD FX-8350 or equivalent with an average CPU Passmark score of 4100 or better",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 980 or Radeon R9 Fury or equivalent with an average Passmark G3D Mark of 9500 or better @1080p",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "4 GB VRAM"
    },
    "requirementsSource": "Steam"
  },
  "company-of-heroes": {
    "minimum": {
      "os": "Windows XP or Vista",
      "processor": "2.0 Ghz Intel Pentium IV or equivalent or AMD Athlon XP or equivalent",
      "memory": "512 MB RAM",
      "graphics": "DirectX 9.0c compatible 64MB video card with Pixel Shader 1.1 support or equivalent and latest manufacturer drivers",
      "storage": "1 GB available space",
      "additionalNotes": "Supported Video Cards: NVIDIA: NVIDIA GeForce 3 series or better with latest manufacturer drivers (excluding the GeForce 4 MX series), ATI: ATI Radeon 9500 series or better with latest manufacturer drivers."
    },
    "recommended": {
      "os": "Windows XP or Vista",
      "processor": "3.0 Ghz Intel Pentium IV or equivalent",
      "memory": "1 GB RAM",
      "graphics": "256 MB NVIDIA GeForce 6800 series or better"
    },
    "requirementsSource": "Steam"
  },
  "command-conquer-remastered-collection": {
    "minimum": {
      "os": "Windows 8.1/10 (64-bit Version)",
      "processor": "Intel Core 2 Duo E4600 @ 2.4ghz or AMD Athlon 64 X2 6400 @ 2.4ghz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GT 420 or ATI Radeon HD 5570",
      "directX": "Version 11",
      "storage": "32 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1/10 (64-bit Version)",
      "processor": "Intel Core i5 4690K or AMD Ryzen 7 1700",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or ATI Radeon HD 7850",
      "directX": "Version 11",
      "storage": "32 GB available space",
      "additionalNotes": "Hard Drive Space: 32 GB on SSD"
    },
    "requirementsSource": "Steam"
  },
  "total-war-warhammer": {
    "minimum": {
      "os": "Windows 7 64Bit",
      "processor": "Intel Core 2 Duo 3.0Ghz",
      "memory": "3 GB RAM",
      "graphics": "(DirectX 11) AMD Radeon HD 5770 1024MB | NVIDIA GTS 450 1024MB | Intel HD4000 @720P",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "PC Integrated graphics chipsets require 4 GB RAM, e.g. Intel HD series. Microsoft no longer supports Windows 10 or older versions."
    },
    "recommended": {
      "os": "Windows 7/8.1/10 64Bit",
      "processor": "Intel Core i5-4570 3.20GHz",
      "memory": "8 GB RAM",
      "graphics": "(DirectX 11) AMD Radeon R9 270X 2048MB | NVIDIA GeForce GTX 760 2048MB @1080P",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions."
    },
    "requirementsSource": "Steam"
  },
  "crusader-kings-ii": {
    "minimum": {
      "os": "Win7 64-bit",
      "processor": "Intel Pentium IV 2.4 GHz or AMD 3500+",
      "memory": "4 GB RAM",
      "storage": "2 GB",
      "graphics": "NVIDIA GeForce 8800 or ATI Radeon X1900, 512mb graphics memory required.",
      "directX": "9.0c"
    },
    "requirementsSource": "Steam"
  },
  "frostpunk": {
    "minimum": {
      "os": "Windows 7/8/10 64-bit",
      "processor": "3.2 GHz Dual Core Processor",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 660, Radeon R7 370 or equivalent with 2 GB of video RAM",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "Please make sure that you have the latest VC package installed, and - if you're using Windows 7 or 8 - that you have the KB4019990 update applied."
    },
    "recommended": {
      "os": "Windows 7/8/10 64-bit",
      "processor": "3.2 GHz Quad Core Processor",
      "memory": "8 GB RAM",
      "graphics": "GeForce 970, Radeon RX 580 or equivalent with 4GB of video RAM",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "Please make sure that you have the latest VC package installed, and - if you're using Windows 7 or 8 - that you have the KB4019990 update applied."
    },
    "requirementsSource": "Steam"
  },
  "frostpunk-2": {
    "minimum": {
      "os": "Windows 10/11 (64-bit)",
      "processor": "AMD Ryzen 5 1600 / Intel Core i5-8400",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 550 4 GB VRAM / NVIDIA GTX 1050Ti 4 GB VRAM / INTEL ARC A310 4GB VRAM",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "SSD required."
    },
    "recommended": {
      "os": "Windows 10/11 (64-bit)",
      "processor": "AMD Ryzen 7 3700x / Intel Core i7-10700",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 5700 8 GB VRAM / NVIDIA 2060 Super RTX 8 GB VRAM / INTEL ARC A770 8GB VRAM",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "SSD required."
    },
    "requirementsSource": "Steam"
  },
  "they-are-billions": {
    "minimum": {
      "os": "Windows 7, 8, 10 (32 and 64 bits)",
      "processor": "INTEL, AMD 2 cores CPU at 2Ghz",
      "memory": "4 GB RAM",
      "graphics": "Intel HD3000, Radeon, Nvidia card with shader model 3, 1GB video ram.",
      "directX": "Version 9.0c",
      "storage": "4 GB available space",
      "additionalNotes": "Minimum resolution: 1360x768, recomended FULL HD 1920x1080."
    },
    "recommended": {
      "os": "Windows 7, 8, 10 (64 bits)",
      "processor": "INTEL. AMD 4 cores CPU at 3Ghz",
      "memory": "8 GB RAM",
      "graphics": "Radeon 7950 or above, Nvidia GTX 670 or above. 4GB video ram.",
      "directX": "Version 9.0c",
      "storage": "4 GB available space",
      "additionalNotes": "4K Monitor (3840x2160)"
    },
    "requirementsSource": "Steam"
  },
  "dead-island-definitive-edition": {
    "minimum": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-2500 @3.3 GHz / AMD FX-8320 @3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 Ti / AMD Radeon HD 6870 (1GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "recommended": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-4670K @3.4 GHz / AMD FX-8350 @4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 290 (2GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "requirementsSource": "Steam"
  },
  "cult-of-the-lamb": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "Intel Core i3-3240 (2 * 3400); AMD FX-4300 (4 * 3800)",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 560 Ti (1024 VRAM); Radeon HD 7750 (1024 VRAM)",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 (2048 VRAM); Radeon R9 380 (2048 VRAM)",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-liberation-hd": {
    "minimum": {
      "os": "Windows Vista SP2, Windows 10(64-bit versions only)",
      "processor": "Intel Core i3 2105 @ 3.1 GHz or AMD Phenom 2 X4 955 @ 3.2GHz",
      "memory": "2 GB RAM",
      "graphics": "Nvidia GeForce 8800GT or AMD Radeon HD4870 (512MB VRAM & Shader Model 4.0)",
      "storage": "3500 MB available space",
      "additionalNotes": "Supported video cards at time of release: Nvidia GeForce 8800GT or better, GeForce 9, GTX 200, GTX 400, GTX 500, GTX 600, GTX 700 series. AMD Radeon HD4870 or better, HD5000, HD6000, HD7000, R7 and R9 series. Note: Latest GeForce drivers tested: 331.65 for all series. Latest Radeon drivers tested: 13.9 Legacy for Radeon HD4870 and Windows Vista, 13.9 for Radeon HD5000 and above. Laptop versions of these cards may work but are NOT officially supported."
    },
    "recommended": {
      "os": "Windows Vista SP2, Windows 10(64-bit versions only)",
      "processor": "Intel Core i5 2400S @ 2.5 GHz or AMD FX 4100 @ 3,6 GHz or better",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 570 or AMD Radeon HD7870 (1250MB VRAM & Shader Model 5.0) or better",
      "storage": "3500 MB available space",
      "additionalNotes": "Supported video cards at time of release: Nvidia GeForce 8800GT or better, GeForce 9, GTX 200, GTX 400, GTX 500, GTX 600, GTX 700 series. AMD Radeon HD4870 or better, HD5000, HD6000, HD7000, R7 and R9 series. Note: Latest GeForce drivers tested: 331.65 for all series. Latest Radeon drivers tested: 13.9 Legacy for Radeon HD4870 and Windows Vista, 13.9 for Radeon HD5000 and above. Laptop versions of these cards may work but are NOT officially supported."
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-rogue": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core2Quad Q6600 @ 2.4 GHz or AMD Athlon II X4 620 @ 2.6 GHzH",
      "memory": "2 GB RAM",
      "graphics": "nVidia GeForce GTS450 or AMD Radeon HD5670 (1024MB VRAM) or Intel HD4600",
      "directX": "Version 11",
      "storage": "12 GB available space",
      "additionalNotes": "Supported Video Cards at time of release: NVIDIA GeForce GTS 450 or better, GeForce 500, 600, 700, 900 series / AMD Radeon HD 5670 or better, Radeon HD 6000, 7000, R7, R9 series / Intel HD4600, HD5200 / Note: Laptop versions of these cards may work but are NOT officially supported."
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5 2400s @ 2.5 GHz or better / AMD FX-6100 @ 3.3 GHz or better",
      "graphics": "nVidia GeForce GTX 560Ti (1024 VRAM) or better / AMD Radeon HD 6870 (1024 VRAM) or better",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-iii-remastered": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5 2400 @ 3.1 GHz, AMD FX 6350 @ 3.9 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660, AMD Radeon R9 270X (2GB VRAM with Shader Model 5.0)",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5 3470 @ 3.2 GHz, AMD FX 8350 @ 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 770 (4GB) or AMD Radeon R9 280X (3GB) or better",
      "directX": "Version 11",
      "storage": "45 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "assassins-creed-freedom-cry": {
    "minimum": {
      "os": "Windows Vista SP2 or Windows 10(64-bit versions only)",
      "processor": "Intel Core2Quad Q8400 @ 2.6 GHz or AMD Athlon II X4 620 @ 2.6 GHz",
      "memory": "2 GB RAM",
      "graphics": "Nvidia GeForce GTX 260 or AMD Radeon HD 4870 (512MB VRAM with Shader Model 4.0 or higher)",
      "storage": "30 GB available space",
      "additionalNotes": "Windows-compatible keyboard and mouse required, optional controller"
    },
    "recommended": {
      "os": "Windows Vista SP2 or Windows 10(64-bit versions only)",
      "processor": "Intel Core i5 2400S @ 2.5 GHz or AMD Phenom II x4 940 @ 3.0 GHz or better",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 470 or AMD Radeon HD 5850 (1024MB VRAM with Shader Model 5.0) or better",
      "storage": "30 GB available space",
      "additionalNotes": "Supported video cards at the time of release: Nvidia GeForce GTX 260 or better and GeForce GTX 400, GTX 500, GTX 600 and GTX 700 series. AMD Radeon HD4870 or better and Radeon HD5000, HD6000 and HD7000 series. Note: Latest GeForce drivers tested: 327.23 for all series. Latest Radeon drivers tested: 13.1 for Radeon HD4000, 13.4 for Radeon HD5000, HD6000 and HD7000 series on Vista and 13.9 for Radeon HD5000, HD6000 and HD7000 series on Win7 and Win8. Laptop versions of these cards may work but are NOT officially supported."
    },
    "requirementsSource": "Steam"
  },
  "far-cry": {
    "minimum": {
      "processor": "AMD Athlon 1 GHz or Pentium III 1 GHz",
      "memory": "256 MB",
      "graphics": "64 MB DirectX 9.0b-compliant graphics card (see supported list*)",
      "directX": "DirectX 9.0b or higher",
      "storage": "4 GB"
    },
    "recommended": {
      "processor": "AMD Athlon 2-3 GHz or Pentium 4 2-3 GHz",
      "memory": "512-1024 MB",
      "graphics": "128 MB GeForce 4 128 MB to GeForce FX 5950; ATI Radeon 9500-9800 XT"
    },
    "requirementsSource": "Steam"
  },
  "the-division": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5-2400 | AMD FX-6100, or better",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 with 2 GB VRAM (current equivalent NVIDIA GeForce GTX 760) | AMD Radeon HD 7770 with 2 GB VRAM, or better - See supported List*",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Laptop models of these desktop cards may work as long as they are on-par in terms of performance with at least the minimum configuration. For an up-to-date list of supported hardware, please visit the FAQ for this game on our website: NVIDIA cards at time of release: GeForce GTX500 series: GeForce GTX560 (2 GB VRAM) or better • GeForce GTX600 series: GeForce GTX660 or better • GeForce GTX700 series: GeForce GTX760 or better • GeForce GTX900 Titan series: GeForce GTX960 or better • Supported AMD cards at time of release: Radeon HD7000 series: Radeon HD7770 (2 GB VRAM) or better • Radeon 200 series: Radeon R7 270 or better • Radeon 300/Fury X series: Radeon R7 370 or better."
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i7-3770 | AMD FX-8350, or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 | AMD Radeon R9 290, or better - See supported List*",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Laptop models of these desktop cards may work as long as they are on-par in terms of performance with at least the minimum configuration. For an up-to-date list of supported hardware, please visit the FAQ for this game on our website: NVIDIA cards at time of release: GeForce GTX500 series: GeForce GTX560 (2 GB VRAM) or better • GeForce GTX600 series: GeForce GTX660 or better • GeForce GTX700 series: GeForce GTX760 or better • GeForce GTX900 Titan series: GeForce GTX960 or better • Supported AMD cards at time of release: Radeon HD7000 series: Radeon HD7770 (2 GB VRAM) or better • Radeon 200 series: Radeon R7 270 or better • Radeon 300/Fury X series: Radeon R7 370 or better."
    },
    "requirementsSource": "Steam"
  },
  "ghost-recon-future-soldier": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Pentium D 3.0 Ghz or AMD Athlon64 X2 4400+ 2.2Ghz",
      "memory": "2GB Windows Vista or Windows 7",
      "graphics": "512 MB DirectX–compliant, Shader 4.0–enabled video card based on nVidia GeForce 8600 GTS/AMD Radeon HD 4650",
      "directX": "DirectX 11",
      "storage": "25 GB"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core2 Quad Q9450/ AMD Phenom II X4 940 or higher",
      "memory": "3 GB Windows Vista & 7",
      "graphics": "1024 MB DirectX–compliant, Shader 4.0–enabled video card based on nVidia GeForce GTX 460 or AMD/ATi HD 5850 or better.",
      "directX": "DirectX 11",
      "storage": "25 GB"
    },
    "requirementsSource": "Steam"
  },
  "rainbow-six-vegas": {
    "minimum": {
      "processor": "3 GHz Pentium 4 or AMD Athlon 3000 (3.5 GHz Pentium 4 or Athlon 3500 recommended)",
      "memory": "1 GB (2 GB recommended)",
      "graphics": "128 MB DirectX 9.0c-compliant, Shader 3.0-enabled video card (256MB recommended) (see supported list*)",
      "directX": "DirectX 9 or higher",
      "storage": "7 GB free"
    },
    "requirementsSource": "Steam"
  },
  "rainbow-six-vegas-2": {
    "minimum": {
      "processor": "3 GHz Pentium 4 or AMD Athlon 3000 (3.5 GHz Pentium 4 or AMD Athlon 3500 recommended)",
      "memory": "1 GB of RAM",
      "graphics": "128 MB DirectX 9.0c-compliant, Shader 3.0-enabled video card (256 MB recommended) (see supported list*)",
      "directX": "DirectX 9.0c",
      "storage": "7 GB free"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia-the-forgotten-sands": {
    "minimum": {
      "os": "Windows XP (SP3) / Windows Vista (SP2)",
      "processor": "2.6 GHz dual-core Intel Pentium D or AMD Athlon 64 X2 3800+ (2.2 GHz Intel Core 2 Duo or AMD Athlon 64 X2 4400+ or higher recommended)",
      "memory": "1 GB Windows XP / 2 GB Windows Vista (2 GB / 4 GB recommended)",
      "graphics": "256 MB DirectX 9.0c–compliant card with Shader Model 3.0 or higher (512 MB recommended) (see supported list*)",
      "directX": "DirectX 9.0c",
      "storage": "8 GB"
    },
    "requirementsSource": "Steam"
  },
  "prince-of-persia": {
    "minimum": {
      "os": "Windows XP/Windows Vista (only)",
      "processor": "Dual core processor 2.6 GHz Intel Pentium D or AMD Athlon 64 X2 3800+ (Intel Core 2 Duo 2.2 GHz or AMD Athlon 64 X2 4400+ or better recommended)",
      "memory": "1 GB Windows XP/2 GB Windows Vista",
      "graphics": "256 MB DirectX 10.0–compliant video card or DirectX 9.0–compliant card with Shader Model 3.0 or higher (see supported list)*",
      "directX": "DirectX 9.0 or 10.0 libraries",
      "storage": "9 GB"
    },
    "requirementsSource": "Steam"
  },
  "trials-evolution-gold-edition": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core2 Duo E6700 @ 2.6 GHz or AMD Athlon64 X2 6000+ @ 3.0Ghz",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10 compliant, 512 Mb video memory",
      "directX": "11",
      "storage": "4 GB HD space"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Quad-core Intel or AMD CPU",
      "memory": "4 GB RAM",
      "graphics": "DirectX 11 compliant, 1024 Mb video memory",
      "directX": "11",
      "storage": "5 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "trials-fusion": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i3 550 @ 3.2 GHz or AMD Athlon II X4 620 @ 2.6 GHz",
      "memory": "3 GB RAM",
      "graphics": "NVIDIA GeForce GTS450 or AMD Radeon HD5770 (1024MB VRAM with Shader Model 5.0 or higher)",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "DirectX 10.1 or higher required"
    },
    "recommended": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Intel Core i5 2400s @ 2.5 GHz or AMD Phenom II X4 955 @ 3.2 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 Ti or better / AMD Radeon HD7850 or better",
      "directX": "Version 11",
      "storage": "8 GB available space",
      "additionalNotes": "DirectX 10.1 or higher required"
    },
    "requirementsSource": "Steam"
  },
  "trackmania-turbo": {
    "minimum": {
      "os": "Originally released for Windows 7, the game can be played on Windows 10 and Windows 11 OS",
      "processor": "Dual core from Intel or AMD at 2 GHz or better",
      "memory": "2 GB RAM",
      "graphics": "Video card must be 512 MB or more and should be a DirectX 10 - compatible or DirectX 11 - compatible",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "thymesia": {
    "minimum": {
      "os": "Windows 10 (64 Bit)",
      "processor": "Intel Core i5 or AMD Ryzen 5",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 950 or Radeon HD 7970",
      "directX": "Version 12",
      "storage": "16 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 Bit)",
      "processor": "Intel Core i7 or AMD Ryzen 7",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "16 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "steelrising": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-3770 or AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060, 6 GB AMD Radeon RX 5600 XT",
      "directX": "Version 12",
      "storage": "67 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-8700 or AMD Ryzen 5 3600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2070 SUPER | NVIDIA GeForce RTX 3060 Ti, 8 GB AMD Radeon RX 5700 XT",
      "directX": "Version 12",
      "storage": "67 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-surge": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "AMD FX-8320 (3,5 GHz) / Intel i5-4690K (3,5 GHz)",
      "memory": "8 GB RAM",
      "graphics": "1 GB, AMD Radeon R7 360 / NVIDIA GeForce GTX 560 Ti",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "AMD FX-8370 (4,0 GHz) / Intel Core i7-3820 (3,6 GHz)",
      "memory": "16 GB RAM",
      "graphics": "4 GB, AMD Radeon RX 480 / NVIDIA GeForce GTX 970",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION"
    },
    "requirementsSource": "Steam"
  },
  "the-surge-2": {
    "minimum": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "AMD FX-8320 (3.5 GHz) / Intel i5-4690K (3.5 GHz)",
      "memory": "8 GB RAM",
      "graphics": "2 GB, AMD Radeon R9 280 / NVIDIA GeForce GTX 950",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Requires a graphics card compatible with Vulkan, requires Internet connection for online features."
    },
    "recommended": {
      "os": "Windows 7/8/10 (64-bit)",
      "processor": "AMD FX-8370 (4.0 GHz) / Intel Core i7-3820 (3.6 GHz)",
      "memory": "16 GB RAM",
      "graphics": "6 GB, AMD Radeon RX Vega 56 / NVIDIA GeForce GTX 980 Ti",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Requires a graphics card compatible with Vulkan, requires Internet connection for online features."
    },
    "requirementsSource": "Steam"
  },
  "ashen": {
    "minimum": {
      "os": "Windows 10 (64 Bit)",
      "processor": "Intel Core i3 @ 3.5GHz or AMD FX-4170",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 760 or AMD R7 270X (2GB VRAM)",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 Bit)",
      "processor": "Intel Core i5 @ 3.5GHz or AMD FX 6 Core",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 or AMD R9 290X (4GB VRAM)",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "salt-and-sanctuary": {
    "minimum": {
      "os": "Windows Vista",
      "processor": "Intel Core 2 Duo 2.8 GHz or equivalent",
      "memory": "1 GB RAM",
      "graphics": "DirectX 10 compatible video card with shader model 3.0 support",
      "directX": "Version 10",
      "storage": "2 GB available space",
      "additionalNotes": "Xbox360 Gamepad recommended"
    },
    "recommended": {
      "os": "Windows 8",
      "processor": "Intel Core 2 Duo or AMD Athlon 64 X2 5600+",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA 9600GT or ATI Radeon HD 5000+ or better",
      "directX": "Version 10",
      "storage": "2 GB available space",
      "additionalNotes": "Xbox360 Gamepad recommended"
    },
    "requirementsSource": "Steam"
  },
  "salt-and-sacrifice": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core 2 Duo 2.8 GHz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "DirectX 10 compatible video card with shader model 3.0 support",
      "directX": "Version 10",
      "storage": "2 GB available space",
      "additionalNotes": "Gamepad recommended"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core 2 Duo or AMD Athlon 64 X2 5600+",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA 9600GT or ATI Radeon HD 5000+ or better",
      "directX": "Version 10",
      "storage": "2 GB available space",
      "additionalNotes": "Gamepad recommended"
    },
    "requirementsSource": "Steam"
  },
  "hellpoint": {
    "minimum": {
      "os": "Windows 7",
      "processor": "4 threads, 2.5+ Ghz",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 760 or better",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "4 cores, 3+ Ghz",
      "memory": "6 GB RAM",
      "graphics": "GeForce GTX 1050",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mortal-shell-enhanced-edition": {
    "minimum": {
      "os": "Windows 7 SP1 or newer",
      "processor": "Intel Core i5-4590 or AMD FX 8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 or AMD Radeon R9 290",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7 or AMD Ryzen 7",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1070 or AMD Radeon RX Vega 56",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "blasphemous": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core2 Duo E8400 or AMD Phenom II x2 550",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 260 or Radeon HD 4850",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-750 or AMD Phenom II x4 945",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 650 or Radeon HD 5770",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "blasphemous-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core 2 Duo E8400 or AMD Phenom II X2 550",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GT 520, 1 GB or AMD Radeon HD 7470, 1 GB or Intel HD Graphics 4400",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i3-550 or AMD FX-4100",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GT 710, 1 GB or AMD Radeon R7 240, 1 GB or Intel HD Graphics 530",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ender-lilies-quietus-of-the-knights": {
    "minimum": {
      "os": "Windows 7 SP1 64 bit",
      "processor": "Dual Core @ 2.00Ghz",
      "memory": "2 GB RAM",
      "graphics": "1GB of video RAM",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "16:9 recommended"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Quad Core @ 2.50Ghz",
      "memory": "4 GB RAM",
      "graphics": "2GB of video RAM",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "16:9 recommended"
    },
    "requirementsSource": "Steam"
  },
  "ender-magnolia-bloom-in-the-mist": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Dual Core @ 2.50Ghz",
      "memory": "4 GB RAM",
      "graphics": "2GB VRAM",
      "directX": "Version 12",
      "storage": "5 GB available space",
      "additionalNotes": "16:9 recommended"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Quad Core @ 3.00Ghz",
      "memory": "8 GB RAM",
      "graphics": "4GB VRAM",
      "directX": "Version 12",
      "storage": "5 GB available space",
      "additionalNotes": "16:9 recommended"
    },
    "requirementsSource": "Steam"
  },
  "deaths-door": {
    "minimum": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i5-8250U (4 * 1800) or equivalent; AMD Phenom II X4 965 (4 * 3400) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce MX 150 ( 2048 MB); Radeon R7 260X (2048 MB)",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i5-4670K (4 * 3400) or equivalent; AMD FX-8350 (8 * 4700) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 ( 2048 MB); Radeon RX 580 (8192 MB)",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tunic": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i5 Quad-Core, 2.7 GHz",
      "memory": "8 GB RAM",
      "graphics": "GTX 660 / RX 460",
      "storage": "2 GB available space",
      "additionalNotes": "Gamepad or Controller Recommended."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel i5 Quad-Core, 3 GHz",
      "memory": "8 GB RAM",
      "graphics": "GTX 1080 Ti / RX Vega 64",
      "storage": "2 GB available space",
      "additionalNotes": "Gamepad or Controller Recommended."
    },
    "requirementsSource": "Steam"
  },
  "star-wars-republic-commando": {
    "minimum": {
      "os": "Windows 2000, XP or Vista",
      "processor": "Pentium III or Athlon 1.0 GHz or faster CPU",
      "memory": "256MB RAM",
      "graphics": "64MB 3D Graphics card with Vertex Shader and Pixel Shader (VS/PS) capability",
      "directX": "9.0b",
      "storage": "2.0GB"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-knights-of-the-old-republic": {
    "minimum": {
      "os": "Windows XP and Windows Vista",
      "processor": "Intel Pentium 3 1Ghz or AMD Athlon 1GHz",
      "memory": "256 RAM",
      "graphics": "32 MB with Hardware T&L",
      "directX": "Directx 9.0b or better",
      "storage": "3.5 GB"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-knights-of-the-old-republic-ii": {
    "minimum": {
      "os": "Windows 7 or newer",
      "processor": "Intel Core i3 (2 Cores), AMD A10",
      "memory": "4GB RAM",
      "storage": "10 GB",
      "graphics": "HD 4400"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-the-force-unleashed": {
    "minimum": {
      "os": "Win XP SP3, Windows Vista SP2 or Windows 7",
      "processor": "Intel Core 2 Duo 2.4 GHz or AMD Athlon X2 5200+",
      "memory": "2 GB",
      "graphics": "3D Hardware Accelerator Card Required - 100% DirectX 9.0c compatible 256 MB Video Memory with Shader 2.0 support (Radeon HD 2900 or Geforce 8600)",
      "directX": "Directx 9.0c compatible",
      "storage": "30GB"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo 2.8 GHz or AMD Athlon X2 Dual-Core 6000+",
      "graphics": "512 MB 3D Hardware Accelerator Card (GeForce 9800 GT)"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-the-force-unleashed-ii": {
    "minimum": {
      "os": "Windows XP SP3, Windows Vista SP2, or Windows 7",
      "processor": "Intel Core 2 Duo 2.4 GHz or AMD Athlon X2 5200+",
      "memory": "2 GB RAM (XP, Vista, or 7)",
      "storage": "10GB + 1GB Swapfile"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo 2.8 GHz or AMD Athlon X2 6000+"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-empire-at-war": {
    "minimum": {
      "processor": "Intel Pentium III 1.0GHz or AMD Athlon 1.0 GHz",
      "os": "Windows XP SP3, Windows Vista SP2, Windows 7",
      "memory": "512 MB",
      "graphics": "64 MB graphics card with Shader Model 2.0 support / ATI Radeon 9600 / NVIDIA 7200 / Intel 965"
    },
    "recommended": {
      "processor": "Intel Pentium Dual Core CPU",
      "os": "Windows XP SP3, Windows Vista SP2, Windows 7",
      "memory": "1 GB",
      "graphics": "256 MB graphics card with Shader Model 3.0 support / ATI Radeon X1900 / NVIDIA 8600"
    },
    "requirementsSource": "Steam"
  },
  "star-wars-dark-forces-remaster": {
    "minimum": {
      "os": "Windows 7 (64-bit required)",
      "processor": "Intel or AMD Dual-Core at 2.0 GHz",
      "memory": "2 GB RAM",
      "graphics": "GPU with DirectX 11 or Vulkan 1.1 support",
      "storage": "420 MB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit required)",
      "processor": "Intel Core i5-2300 2.8 GHz/AMD Phenom II X4 945 3.0 GHz or equivalent",
      "memory": "4 GB RAM",
      "graphics": "GPU with DirectX 11 or Vulkan 1.1 support"
    },
    "requirementsSource": "Steam"
  },
  "mass-effect": {
    "minimum": {
      "processor": "Intel P4 2.4 Ghz or faster / AMD 2.0 Ghz",
      "memory": "1.0 GB RAM or more (2.0 GB for Vista)",
      "graphics": "DirectX 9.0c compatible, ATI X1300 XT or greater (ATI X1300, X1300 Pro, X1600 Pro, Radeon 2600 HD, and HD 2400 are below minimum system requirements); NVidia GeForce 6800 or greater (7300, 7600 GS, 8500 are below minimum system requirements)",
      "storage": "12.0 GB or more free hard drive space",
      "directX": "9.0c"
    },
    "requirementsSource": "Steam"
  },
  "mass-effect-2": {
    "minimum": {
      "os": "Windows 7 64bit",
      "processor": "1.8GHz Intel Core 2 Duo or equivalent AMD CPU",
      "memory": "2 GB RAM",
      "graphics": "256 MB (with Pixel Shader 3.0 support)",
      "directX": "Version 9.0c",
      "storage": "22 GB available space",
      "additionalNotes": "Please note that NVIDIA GeForce 7300, 8100, 8200, 8300, 8400, and 9300; ATI Radeon HD3200, and HD4350 are below minimum system requirements. Updates to your video and sound card drivers may be required."
    },
    "recommended": {
      "os": "Windows 7 64bit",
      "processor": "2.6+ GHz Core 2 Duo Intel or equivalent AMD CPU",
      "memory": "2 GB RAM",
      "graphics": "ATI Radeon HD 2900 XT, NVIDIA GeForce 8800 GT, or better recommended",
      "directX": "Version 9.0c",
      "storage": "22 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mass-effect-3": {
    "minimum": {
      "os": "Win 7",
      "processor": "1.8 GHz Intel Core 2 Duo (equivalent AMD CPU)",
      "memory": "2 GB RAM",
      "graphics": "Supported chipsets: NVIDIA 7900 or better; ATI X1800 or better. Please note that NVIDIA GeForce 9300, 8500, 8400, and 8300 are below minimum system requirements, as are AMD/ATI Radeon HD3200, HD3300, and HD4350. Updates to your video and sound card drivers may be required.",
      "directX": "Version 9.0c",
      "storage": "15 GB available space",
      "additionalNotes": "Supported chipsets: NVIDIA 7900 or better; ATI X1800 or better. Please note that NVIDIA GeForce 9300, 8500, 8400, and 8300 are below minimum system requirements, as are AMD/ATI Radeon HD3200, HD3300, and HD4350. Updates to your video and sound card drivers may be required."
    },
    "recommended": {
      "os": "Win 7",
      "processor": "2.4 GHz Intel Core 2 Duo (equivalent AMD CPU)",
      "memory": "4 GB RAM",
      "graphics": "AMD/ATI Radeon HD 4850 512 MB or greater / NVidia GeForce 9800 GT 512 MB or greater",
      "directX": "Version 9.0c",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dragon-age-the-veilguard": {
    "minimum": {
      "os": "64 bit Windows 10/11",
      "processor": "Intel Core i5-8400 / AMD Ryzen 3 3300X* (see notes)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 970/1650 / AMD Radeon R9 290X",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "SSD Preferred, HDD Supported; AMD AM4 CPUs on Windows 11 require AGESA V2 1.2.0.7 or newer"
    },
    "recommended": {
      "os": "64 bit Windows 10/11",
      "processor": "Intel Core i9-9900K / AMD Ryzen 7 3700X* (see notes)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA RTX 2070 / AMD Radeon RX 5700XT",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "SSD Required; AMD AM4 CPUs on Windows 11 require AGESA V2 1.2.0.7 or newer"
    },
    "requirementsSource": "Steam"
  },
  "dead-space": {
    "minimum": {
      "os": "Window 10 64-bit +",
      "processor": "Ryzen 5 2600x, Core i5 8600",
      "memory": "16 GB RAM",
      "graphics": "AMD RX 5700, GTX 1070",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "50GB SATA SSD"
    },
    "recommended": {
      "os": "Window 10 64-bit +",
      "processor": "Ryzen 5 5600X,Core i5 11600K",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX 6700 XT, Geforce RTX 2070",
      "directX": "Version 12",
      "storage": "50 GB available space",
      "additionalNotes": "50GB SSD PCIe compatible"
    },
    "requirementsSource": "Steam"
  },
  "dead-space-2": {
    "minimum": {
      "processor": "2.8 GHz processor or equivalent",
      "memory": "1 GB RAM (XP), 2 GB RAM (Vista or Windows 7)",
      "storage": "At least 10GB of hard drive space for installation, plus additional space for saved games",
      "graphics": "NVIDIA GeForce 6800 or better (7300, 7600 GS, and 8500 are below minimum system requirements), ATI X1600 Pro or better (X1300, X1300 Pro and HD2400 are below minimum system requirements), 256MB Video Card and Shader Model 3.0 required",
      "directX": "DirectX 9.0c"
    },
    "requirementsSource": "Steam"
  },
  "dead-space-3": {
    "minimum": {
      "os": "FOR (SP3), Vista (SP1) or WINDOWS 7",
      "processor": "2.8 GHz processor or equivalent",
      "memory": "1 GB RAM",
      "graphics": "NVIDIA GeForce 6800 or better (7300, 7600 GS, and 8500 are below minimum system requirements), ATI X1600 Pro or better (X1300, X1300 Pro and HD2400 are below minimum system requirements), 256MB Video Card and Shader Model 3.0 required",
      "directX": "Version 9.0c",
      "storage": "10 GB available space",
      "additionalNotes": "Please note that attempting to play the game using video hardware that isn’t listed above may result in reduced performance, graphical issues or cause the game to not run at all."
    },
    "requirementsSource": "Steam"
  },
  "the-callisto-protocol": {
    "minimum": {
      "os": "Windows 10/11",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 11",
      "storage": "75 GB available space"
    },
    "recommended": {
      "os": "Windows 10/11",
      "processor": "Intel Core i7-8700 or AMD Ryzen 5 3600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 or AMD Radeon RX 5700",
      "directX": "Version 12",
      "storage": "75 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "requirementsSource": "Steam"
  },
  "mirrors-edge": {
    "minimum": {
      "processor": "3.0 GHz or faster",
      "memory": "1 GB RAM or more",
      "graphics": "DirectX 9.0c compatible video card, Shader Model 3.0 required. Video card must have 256 MB, NVIDIA GeForce 6800 or better",
      "storage": "8 GB free space"
    },
    "requirementsSource": "Steam"
  },
  "mirrors-edge-catalyst": {
    "minimum": {
      "os": "Windows 7 64-Bit (use the latest Service Pack)",
      "processor": "Intel i3-3250 / AMD FX-6350. (Note: Mirror's Edge Catalyst requires at least 4 logical cores to run)",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti 2GB or better / AMD Radeon R9 270x or better",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit (use the latest Service Pack)",
      "processor": "Intel Core i7-3770 at 3.4 GHz / AMD FX-8350 at 4.0 GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 4GB or better / AMD Radeon R9 280x 3GB or better",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "crysis": {
    "minimum": {
      "processor": "2.8 GHz or faster (XP) or 3.2 GHz or faster* (Vista)",
      "memory": "1.0 GB RAM (XP) or 1.5 GB RAM (Vista)",
      "graphics": "256 MB**",
      "directX": "DirectX 9.0c (included)",
      "storage": "12GB"
    },
    "recommended": {
      "processor": "Intel Core 2 DUO @ 2.2GHz or AMD Athlon 64 X2 4400+",
      "memory": "2.0 GB RAM",
      "graphics": "NVIDIA GeForce 8800 GTS/640 or similar"
    },
    "requirementsSource": "Steam"
  },
  "crysis-2": {
    "minimum": {
      "os": "Windows XP, Vista or Windows 7, with the latest Service Pack",
      "processor": "Intel Core 2 Duo at 2Ghz, or AMD Athlon 64 x2 2Ghz, or better",
      "memory": "2GB",
      "storage": "9Gb",
      "graphics": "NVidia 8800GT with 512Mb RAM or better, ATI 3850HD with 512Mb RAM or better",
      "directX": "9.0c"
    },
    "requirementsSource": "Steam"
  },
  "crysis-3": {
    "minimum": {
      "os": "Windows 7 or Windows 8",
      "processor": "2.4 GHz Intel Core 2 Duo / 2.7 GHz AMD Athlon 64X2",
      "memory": "3 GB RAM",
      "graphics": "1 GB Video RAM or better / NVidia GTS 450 or AMD Radeon HD5770",
      "directX": "Version 11",
      "storage": "17 GB available space"
    },
    "recommended": {
      "os": "Windows 7 or Windows 8",
      "processor": "2.4 GHz Intel Core i5-750 / 2.7 GHz AMD Phenom II X4 805",
      "memory": "4 GB RAM",
      "graphics": "1 GB Video RAM or better / NVidia GTX560 or AMD Radeon HD5870",
      "directX": "Version 11",
      "storage": "17 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-hot-pursuit": {
    "minimum": {
      "os": "Windows XP SP3, Windows XP 64-bit SP2, Windows Vista SP2 (32- or 64-bit), or Windows 7 (32- or 64-bit). (Not Supported - Windows 95, Windows 98, Windows ME, Windows NT 4.0, and Windows 2000 are not supported.)",
      "processor": "Intel Core 2 Duo 2.0 GHZ or AMD Athlon X2 64 2.4GHZ; 1.5 GB Windows XP / 2 GB Windows Vista - Windows 7",
      "memory": "1GB (XP), 1.5GB (Vista), 1.5 GB (Windows 7)",
      "storage": "8 GB free hard disk space. Additional space required for DirectX 9.0c installation and for saved games",
      "graphics": "DirectX 9.0c Compatible 3D-accelerated 256 MB video card with Shader Model 3.0* or higher",
      "directX": "DirectX 9.0c"
    },
    "requirementsSource": "Steam"
  },
  "need-for-speed-shift": {
    "minimum": {
      "os": "Windows XP (Service Pack 3) / Windows Vista (Service Pack 2) / Windows 7",
      "processor": "1.6GHz Intel Core2 or faster/AMD X2 3800+ or faster",
      "memory": "(Windows XP) 1 GB RAM; (Windows Vista/Windows 7) 1.5 GB RAM",
      "graphics": "256 MB Video Card, with support for Pixel Shader 3.0*",
      "directX": "DirectX 9.0c compatible",
      "storage": "6 GB"
    },
    "requirementsSource": "Steam"
  },
  "simcity-4-deluxe-edition": {
    "minimum": {
      "os": "Windows XP",
      "processor": "PIII 500 or equivalent",
      "memory": "256MB",
      "graphics": "32MB supported Direct3D capable video card with DirectX 7.0 or greater compatible driver",
      "directX": "DirectX 8.1",
      "storage": "1.6GB"
    },
    "requirementsSource": "Steam"
  },
  "spore": {
    "minimum": {
      "processor": "2.0 GHz Intel Pentium 4 or equivalent",
      "memory": "512 MB RAM (768 MB RAM for Vista)",
      "graphics": "128 MB Video Card, with support for Pixel Shader 2.0",
      "directX": "The latest version of DirectX 9.0c or higher",
      "storage": "At least 4 GB of hard drive space, with at least 1 GB additional space for creations"
    },
    "requirementsSource": "Steam"
  },
  "plants-vs-zombies": {
    "minimum": {
      "os": "Windows XP/Vista/7",
      "processor": "1.2GHz+ processor",
      "memory": "1GB of RAM",
      "graphics": "128MB of video memory, 16-bit or 32-bit color quality",
      "directX": "DirectX 8 or later",
      "storage": "65+MB of free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "mafia": {
    "minimum": {
      "os": "Windows XP / Vista / 7 / 8 / 10",
      "processor": "1.4 GHz or faster",
      "memory": "2 GB RAM",
      "graphics": "3D Graphics card compatible with DirectX 9.0",
      "directX": "Version 9.0",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "mafia-ii": {
    "minimum": {
      "os": "Microsoft Windows XP (SP2 or later) / Windows Vista / Windows 7",
      "processor": "Pentium D 3Ghz or AMD Athlon 64 X2 3600+ (Dual core) or higher",
      "memory": "1.5 GB RAM",
      "storage": "8GB",
      "graphics": "nVidia GeForce 8600 / ATI HD2600 Pro or better"
    },
    "recommended": {
      "os": "Microsoft Windows XP (SP2 or later) / Windows Vista / Windows 7",
      "processor": "2.4 GHz Quad Core processor",
      "memory": "2GB",
      "storage": "10GB",
      "graphics": "nVidia GeForce 9800 GTX / ATI Radeon HD 3870 or better"
    },
    "requirementsSource": "Steam"
  },
  "mafia-iii": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel I5-2500K, AMD FX-8120",
      "memory": "6 GB RAM",
      "graphics": "2GB of Video Memory & NVIDIA GeForce GTX 660, AMD Radeon HD7870",
      "storage": "50 GB available space",
      "additionalNotes": "Windows 8.1 users may need additional Windows Update files: Please Click here for information"
    },
    "recommended": {
      "os": "Windows 7 64-bit",
      "processor": "Intel I7-3770, AMD FX 8350 4.0 Ghz",
      "memory": "8 GB RAM",
      "graphics": "4GB of Video Memory & NVIDIA Geforce GTX 780 or GeForce GTX 1060, AMD Radeon R9 290X",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "sleeping-dogs": {
    "minimum": {
      "os": "Windows Vista Service Pack 2",
      "processor": "Core 2 Duo 2.4 GHz or Althon X2 2.7 GHz",
      "memory": "2GB",
      "storage": "15GB",
      "graphics": "DirectX 10 or 11 compatible Nvidia or AMD ATI card, ATI Radeon 3870 or higher, Nvidia GeForce 8800 GT or higher",
      "directX": "10"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Quad-core Intel or AMD CPU",
      "memory": "4GB",
      "storage": "15GB",
      "graphics": "DirectX 11 Nvidia or AMD ATI card, Nvidia GeForce GTX 560 or ATI Radeon 6950",
      "directX": "11"
    },
    "requirementsSource": "Steam"
  },
  "saints-row-the-third": {
    "minimum": {
      "os": "Windows XP",
      "processor": "2GHz Dual Core Processor (Intel Core 2 Duo or AMD Athlon X2) or higher",
      "memory": "2GB System RAM or more",
      "graphics": "320MB Video RAM GPU w/ Shader Model 3.0 support. NVIDIA GeForce 8800 series or better. ATI Radeon HD3800 series or better",
      "directX": "9.0c",
      "storage": "10GB"
    },
    "recommended": {
      "os": "Microsoft Windows 7",
      "processor": "Any Quad Core Processor (Intel Core i5 or AMD Phenom II X4) or 3.0+ Dual Core CPU",
      "memory": "4GB System RAM or more",
      "graphics": "1GB Video RAM GPU w/ Shader Model 4.0 support. NVIDIA GeForce GTX 400 series or better. ATI Radeon HD5000 series or better",
      "directX": "DirectX 11",
      "storage": "10 GB"
    },
    "requirementsSource": "Steam"
  },
  "saints-row-gat-out-of-hell": {
    "minimum": {
      "os": "Windows Vista (x86 or x64)",
      "processor": "Intel Core 2 Quad Q6600 | AMD Athlon II x3",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 260 | AMD Radeon HD 5800 series",
      "directX": "Version 10",
      "storage": "7 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (x86 or x64)",
      "processor": "Intel i3 2100T | AMD Phenom II x4 or higher",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GTX 560 | AMD Radeon HD 6800 series or higher",
      "directX": "Version 11",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "prototype": {
    "minimum": {
      "os": "Windows XP (with Service Pack 3) or Windows Vista",
      "processor": "Intel Core2 Duo 2.6 GHz or AMD Athlon 64 X2 4000+ or better",
      "memory": "Vista 2 GB RAM / XP 1 GB RAM",
      "graphics": "All NVIDIA GeForce 7800 GT 256 MB and better chipsets. All ATI Radeon X1800 256 MB and better chipsets",
      "directX": "Microsoft DirectX 9.0c",
      "storage": "8GB of free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "sunset-overdrive": {
    "minimum": {
      "os": "Windows 8 or higher",
      "processor": "Intel Core i5 3470 @ 3.0hz || AMD-FX-6300",
      "memory": "8 GB RAM",
      "graphics": "Geforce 750 Ti || AMD Radeon R7 260X",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5 4690 @ 3.5hz || AMD-FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Geforce 970 or Geforce GTX 1060 || AMD Radeon R9 290x or Radeon RX 480",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "agents-of-mayhem": {
    "minimum": {
      "os": "Windows 7/8/10 64bit",
      "processor": "Intel Core i3-3240 or above / or AMD equivalent",
      "memory": "8192 MB RAM",
      "graphics": "GeForce GTX 750 Ti or above / or AMD equivalent",
      "storage": "38 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 64bit",
      "processor": "Intel Core i5-4670K or above / or AMD equivalent",
      "memory": "12288 MB RAM",
      "graphics": "GeForce GTX 1060 or above / or AMD equivalent",
      "storage": "38 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "shadow-of-mordor": {
    "minimum": {
      "os": "64-bit: Vista SP2, Win 7 SP1, Win 8.1",
      "processor": "Intel Core i5-750, 2.67 GHz | AMD Phenom II X4 965, 3.4 GHz",
      "memory": "3 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 | AMD Radeon HD 5850",
      "directX": "Version 11",
      "storage": "44 GB available space"
    },
    "recommended": {
      "os": "64-bit: Win 7 SP1, Win 8.1",
      "processor": "Intel Core i7-3770, 3.4 GHz | AMD FX-8350, 4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 | AMD Radeon HD 7950",
      "directX": "Version 11",
      "storage": "57 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lara-croft-and-the-temple-of-osiris": {
    "minimum": {
      "os": "Windows Vista, Windows 7, Windows 8",
      "processor": "2.0 GHz high end Dual Core CPU",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon HD 6000 series or better / NVidia GeForce 500 series or better",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows Vista, Windows 7, Windows 8",
      "processor": "Quad core CPU: AMD Phenom II X4 955 or Intel Core i5-750",
      "memory": "8 GB RAM",
      "graphics": "AMD Radeon HD R7/ NVidia GTX 650",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "control": {
    "minimum": {
      "os": "Windows 7, 64-bit",
      "processor": "Intel Core i5-4690 / AMD FX 4350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 280X",
      "directX": "Version 11",
      "storage": "42 GB available space",
      "additionalNotes": "Additional Features: Widescreen support 21:9 / Remappable controls / Uncapped frame-rate / G-Sync / Freesync support"
    },
    "recommended": {
      "os": "Windows 10, 64-bit",
      "processor": "Intel Core i5-7600K / AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1660/1060 / AMD Radeon RX 580 AMD | For Ray Tracing: GeForce RTX 2060",
      "directX": "Version 12",
      "storage": "42 GB available space",
      "additionalNotes": "Additional Features: Widescreen support 21:9 / Remappable controls / Uncapped frame-rate / G-Sync / Freesync support"
    },
    "requirementsSource": "Steam"
  },
  "alan-wake": {
    "minimum": {
      "os": "Windows XP SP2",
      "processor": "Dual Core 2GHz Intel or 2.8GHz AMD",
      "memory": "2 GB RAM",
      "graphics": "DirectX 10 compatible with 512MB RAM",
      "directX": "9.0c",
      "storage": "8 GB HD space"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Quad Core 2.66GHz Intel or 3.2GHz AMD",
      "memory": "4 GB RAM",
      "graphics": "DirectX 10 compatible or later with 1GB RAM",
      "directX": "10",
      "storage": "8 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "hitman-absolution": {
    "minimum": {
      "os": "Windows Vista, 7",
      "processor": "True dual core CPU (Intel, AMD)",
      "storage": "24GB",
      "memory": "2 GB RAM",
      "graphics": "NV8600 512 Mb RAM, or AMD equivalent",
      "directX": "10"
    },
    "recommended": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i7 or AMD Athlon II X4",
      "storage": "24GB",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 260 or ATI Radeon HD 5770",
      "directX": "11"
    },
    "requirementsSource": "Steam"
  },
  "hitman-go-definitive-edition": {
    "minimum": {
      "os": "Windows XP SP2 and above",
      "processor": "Intel Pentium 4 or AMD Athlon 64 X2",
      "memory": "1 GB RAM",
      "graphics": "ATI Radeon X700 (256 MB) or NVidia Equivalent (256 MB) or better.",
      "directX": "Version 9.0",
      "storage": "2 GB available space"
    },
    "recommended": {
      "os": "Windows 7 / Windows 8 / Windows 10 64-bit (latest service pack)",
      "processor": "Intel Core 2 Duo (3.0 GHz) or AMD Athlon 64 X2 5000+ (2.6 GHz) or better",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce 8800 GT (512 MB) or ATI Radeon HD 4870 (1Gb) or better",
      "directX": "Version 9.0",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "thief": {
    "minimum": {
      "os": "Windows Vista with Platform Update for Windows Vista",
      "processor": "High-Performance Dual Core CPU or Quad Core CPU",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon 4800 series / Nvidia GTS 250",
      "directX": "Version 10",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7, Windows 8",
      "processor": "AMD FX 8000 series or better / Intel Quad i7 Core CPU",
      "memory": "4 GB RAM",
      "graphics": "AMD Radeon HD R9 series or better / Nvdia GTX 660 series or better",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "thief-gold": {
    "minimum": {
      "os": "Windows XP or Windows Vista",
      "processor": "1.8 GHz Processor",
      "memory": "512MB RAM (1 GB recommended)",
      "storage": "2GB HDD",
      "graphics": "3D graphics card compatible with DirectX 7 (compatible with DirectX 9 recommended)",
      "directX": "7"
    },
    "requirementsSource": "Steam"
  },
  "thief-ii-the-metal-age": {
    "minimum": {
      "os": "Windows XP or Windows Vista",
      "processor": "1.8 GHz Processor",
      "memory": "512MB RAM (1 GB recommended)",
      "storage": "2GB HDD",
      "graphics": "3D graphics card compatible with DirectX 7 (compatible with DirectX 9 recommended)",
      "directX": "7"
    },
    "requirementsSource": "Steam"
  },
  "metro-exodus-enhanced-edition": {
    "minimum": {
      "os": "Windows 7/8/10",
      "processor": "Intel Core i5-4440 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 670 / GeForce GTX 1050 / AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "59 GB available space",
      "additionalNotes": "Enhanced Edition requires Nvidia RTX or AMD RX GPU"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4770k or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1070 / GeForce RTX 2060 / AMD RX VEGA 56",
      "directX": "Version 12",
      "storage": "59 GB available space",
      "additionalNotes": "Enhanced Edition requires Nvidia RTX or AMD RX GPU"
    },
    "requirementsSource": "Steam"
  },
  "s-t-a-l-k-e-r-shadow-of-chernobyl": {
    "minimum": {
      "processor": "Intel Pentium 4 2.0 Ghz / AMD XP 2200+",
      "graphics": "128 MB DirectX 8.0 compatible card / nVIDIA GeForce 5700 / ATI Radeon 9600",
      "memory": "512 MB RAM",
      "storage": "6 GB free hard disc space"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo E6400 / AMD 64 X2 4200+",
      "graphics": "256 MB DirectX 9.0c compatible card* / nVIDIA GeForce 8800 GT / ATI Radeon HD 2900 XT",
      "memory": "2 GB RAM",
      "storage": "10 GB free hard disc space"
    },
    "requirementsSource": "Steam"
  },
  "s-t-a-l-k-e-r-clear-sky": {
    "minimum": {
      "processor": "Intel Pentium 4 2.0 Ghz / AMD XP 2200+",
      "graphics": "128 MB DirectX 8.0 compatible card / nVIDIA GeForce 5700 / ATI Radeon 9600",
      "memory": "512 MB RAM",
      "storage": "6 GB free hard disc space"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo E6400 / AMD 64 X2 4200+",
      "graphics": "256 MB DirectX 9.0c compatible card* / nVIDIA GeForce 8800 GT / ATI Radeon HD 2900 XT",
      "memory": "2 GB RAM",
      "storage": "10 GB free hard disc space"
    },
    "requirementsSource": "Steam"
  },
  "s-t-a-l-k-e-r-call-of-pripyat": {
    "minimum": {
      "processor": "Intel Pentium 4 2.0 Ghz / AMD XP 2200+",
      "graphics": "128 MB DirectX 8.0 compatible card / nVIDIA GeForce 5700 / ATI Radeon 9600",
      "memory": "768 MB RAM",
      "storage": "6 GB free hard disc space"
    },
    "recommended": {
      "processor": "Intel Core 2 Duo E6400 / AMD 64 X2 4200+",
      "graphics": "256 MB DirectX 9.0c compatible card* / nVIDIA GeForce 8800 GT / ATI Radeon HD 2900 XT",
      "memory": "2 GB RAM",
      "storage": "10 GB free hard disc space"
    },
    "requirementsSource": "Steam"
  },
  "s-t-a-l-k-e-r-2-heart-of-chornobyl": {
    "minimum": {
      "os": "Windows 10 x64 / Windows 11 x64",
      "processor": "Intel Core i7-7700K / AMD Ryzen 5 1600X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB / Intel Arc A750",
      "storage": "160 GB available space",
      "additionalNotes": "Graphics Preset: LOW / Resolution: 1080p / Target FPS: 30. 16 GB Dual Channel RAM. SSD required. The listed specifications were evaluated using TSR and comparable technologies."
    },
    "recommended": {
      "os": "Windows 10 x64 / Windows 11 x64",
      "processor": "Intel Core i7-11700 / AMD Ryzen 7 5800X",
      "memory": "32 GB RAM",
      "graphics": "Nvidia GeForce RTX 3070 Ti / Nvidia GeForce RTX 4070 / AMD Radeon RX 6800 XT",
      "storage": "160 GB available space",
      "additionalNotes": "Graphics Preset: HIGH / Resolution: 1440p / Target FPS: 60. 32 GB Dual Channel RAM. SSD required. The above specifications were tested with TSR, DLSS, FSR and XeSS."
    },
    "requirementsSource": "Steam"
  },
  "dead-island-riptide": {
    "minimum": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-2500 @3.3 GHz / AMD FX-8320 @3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 560 Ti / AMD Radeon HD 6870 (1GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "recommended": {
      "os": "Windows 7 64-bit / Windows 8 64-bit / Windows 8.1 64-bit / Windows 10 64-bit",
      "processor": "Intel Core i5-4670K @3.4 GHz / AMD FX-8350 @4.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780 / AMD Radeon R9 290 (2GB VRAM)",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "Laptop versions of graphics cards may work but are NOT officially supported. Windows-compatible keyboards, mouse, optional controller (Xbox 360 Controller for Windows recommended)"
    },
    "requirementsSource": "Steam"
  },
  "call-of-juarez-bound-in-blood": {
    "minimum": {
      "os": "Windows XP SP2 and SP3/Windows Vista (only)",
      "processor": "3.2 GHz Intel Pentium 4 or 2.66 GHz Pentium D/AMD Athlon64 3500+",
      "memory": "1024 MB RAM (2 GB recommended)",
      "graphics": "256 MB DirectX 10.0/9.0-compliant video card with Shader Model 3.0 or higher (see supported list*)",
      "directX": "9.0c/10.0 (included)",
      "storage": "4 GB free"
    },
    "requirementsSource": "Steam"
  },
  "call-of-juarez-gunslinger": {
    "minimum": {
      "os": "Windows XP (SP3) / Windows Vista (SP2) / Windows 7 (SP1) / Windows 8",
      "processor": "2 GHz Intel Core2 Duo or 2 GHz AMD Athlon 64 X2",
      "memory": "2 GB RAM",
      "graphics": "512 MB DirectX 9.0c–compliant",
      "directX": "9.0c",
      "storage": "5 GB HD space"
    },
    "recommended": {
      "os": "Windows 7 (SP1)",
      "processor": "3 GHz Intel Core2 Duo or 3 GHz AMD Athlon 64 X2 or better",
      "memory": "4 GB RAM",
      "graphics": "1024 MB DirectX 10–compliant or higher",
      "directX": "10",
      "storage": "5 GB HD space"
    },
    "requirementsSource": "Steam"
  },
  "kingdoms-of-amalur-re-reckoning": {
    "minimum": {
      "os": "Windows 7, Windows, 8, Windows 10 (64 bit)",
      "processor": "Intel or AMD Dual Core CPU 2.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "DirectX 10 Feature Level AMD or NVIDIA Card with 1 GB VRAM",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "recommended": {
      "os": "Windows 7, Windows, 8, Windows 10 (64 bit)",
      "processor": "Intel or AMD Quad Core CPU 3 GHz",
      "memory": "8 GB RAM",
      "graphics": "DirectX 11 Feature Level AMD or NVIDIA Card with 2 GB VRAM",
      "directX": "Version 11",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "greedfall": {
    "minimum": {
      "os": "Windows 7/8/10 (64 bits)",
      "processor": "Intel Core i5-3450 (3.1 GHz) / AMD FX-6300 X6 (3.5 GHz)",
      "memory": "8 GB RAM",
      "graphics": "2 GB, GeForce GTX 660/Radeon HD 7870",
      "storage": "25 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64 bits)",
      "processor": "Intel Core i5-4690 (3.5 GHz)/AMD FX-8300 (3.3 GHz)",
      "memory": "16 GB RAM",
      "graphics": "4 GB, GeForce GTX 980 / Radeon RX 590",
      "storage": "25 GB available space",
      "additionalNotes": "INTERNET CONNECTION REQUIRED FOR GAME ACTIVATION"
    },
    "requirementsSource": "Steam"
  },
  "greedfall-2": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i7-4790 or AMD Ryzen 5 1500X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060, 6GB or AMD Radeon RX 5500 XT, 8GB",
      "directX": "Version 12",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7-10700K or AMD Ryzen 5 5600x",
      "memory": "16 GB RAM",
      "graphics": "NVIDA GeForce RTX 3060 Ti, 8GB or AMD Radeon 6700XT, 12GB",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "High 1080p @ 60 FPS"
    },
    "requirementsSource": "Steam"
  },
  "elex": {
    "minimum": {
      "os": "64-bit Windows 7, Windows 8.1, Windows 10",
      "processor": "Intel Core i5 3570, AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 2GB, AMD Radeon 7850 2GB",
      "directX": "Version 11",
      "storage": "35 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7, Windows 8.1, Windows 10",
      "processor": "Intel Core i7-4790, AMD FX-8350",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 3GB, AMD RX 480 4GB",
      "directX": "Version 11",
      "storage": "35 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "elex-ii": {
    "minimum": {
      "os": "Windows 10, 64 Bit",
      "processor": "AMD Ryzen 3 3100 / Intel Core i5-7400",
      "memory": "12 GB RAM",
      "graphics": "Radeon RX 5600 XT / Geforce GTX 1060",
      "directX": "Version 11",
      "storage": "90 GB available space"
    },
    "recommended": {
      "os": "Windows 10, 64 Bit",
      "processor": "AMD Ryzen 7 2700 / Intel Core i5-9500F",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX 5700 XT / Geforce RTX 2060",
      "directX": "Version 11",
      "storage": "90 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "outward": {
    "minimum": {
      "os": "Windows 7 (64 Bit) / 8 (64 Bit) / 10 (64 Bit)",
      "processor": "Intel Core i5-750 or equivalent",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GTX 660 or equivalent",
      "storage": "51 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (64 Bit) / 8 (64 Bit) / 10 (64 Bit)",
      "processor": "Intel Core i5-2400 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 960 or equivalent",
      "storage": "51 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "outward-2": {
    "minimum": {
      "os": "WINDOWS 10",
      "processor": "Ryzen 3 1300X",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 960",
      "storage": "25 GB available space",
      "additionalNotes": "You can also go below Minimum and play our Potato mode. We don't guarantee a 100% gameplay parity but it should be playable"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Ryzen 5 5600X",
      "memory": "16 GB RAM",
      "graphics": "GeForce RTX 3060",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "divinity-original-sin": {
    "minimum": {
      "os": "Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core2 Duo E6600 or equivalent",
      "memory": "2048 MB RAM",
      "graphics": "DirectX 11 Compatible GPU",
      "directX": "Version 11",
      "storage": "10000 MB available space"
    },
    "recommended": {
      "os": "Windows 7 SP1 64-bit or Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel i5 2400 or higher",
      "memory": "4096 MB RAM",
      "graphics": "NVIDIA GeForce GTX 550 or ATI Radeon HD 6XXX or higher",
      "directX": "Version 11",
      "storage": "10000 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "tyranny": {
    "minimum": {
      "os": "Windows 7 64-bit or newer",
      "processor": "Intel Core 2 Quad Q9505 @ 2.80 GHz / AMD Athlon II X4 840 @ 3.10 GHz",
      "memory": "6 GB RAM",
      "graphics": "ATI Radeon HD 5770 or NVIDIA GeForce GTS450 with 1GB VRAM",
      "storage": "15 GB available space"
    },
    "recommended": {
      "os": "Windows 7 64-bit or newer",
      "processor": "Intel Core i3-2100 @ 3.10 GHz / AMD Phenom II X4 955 @ 3.10 GHz",
      "memory": "8 GB RAM",
      "graphics": "Radeon HD 6850 or NVIDIA GeForce GTX 560 with 1GB VRAM",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "baldurs-gate-enhanced-edition": {
    "minimum": {
      "os": "Windows 7, 8.1, 10, 11 64 bit",
      "processor": "Dual Core Processor",
      "memory": "1 GB RAM",
      "graphics": "OpenGL 2.0 compatible",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "baldurs-gate-ii-enhanced-edition": {
    "minimum": {
      "os": "Windows 7, 8.1, 10, 11 64 bit",
      "processor": "Dual Core Processor",
      "memory": "1 GB RAM",
      "graphics": "OpenGL 2.0 compatible",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "planescape-torment-enhanced-edition": {
    "minimum": {
      "os": "Windows XP, Vista, 7, 8.1, 10",
      "processor": "Dual Core Processor",
      "memory": "1 GB RAM",
      "graphics": "OpenGL 2.0 compatible",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-witcher": {
    "minimum": {
      "directX": "DirectX 9.0c (included) or higher",
      "processor": "Intel Pentium 4 2.4 GHz or Athlon 64 +2800 (Intel Pentium 4 3.0 GHz or AMD Athlon 64 +3000 recommended). Athlon XP series, such as the Athlon XP +2400, is not supported",
      "graphics": "NVIDIA GeForce 6600 or ATI Radeon 9800 or better (NVIDIA GeForce 7800 GTX or ATI Radeon X1950 XT or better recommended)",
      "memory": "1 GB RAM (2 GB RAM recommended)",
      "storage": "15 GB Free"
    },
    "requirementsSource": "Steam"
  },
  "the-witcher-3-wild-hunt-blood-and-wine": {
    "minimum": {
      "os": "64-bit Windows 7, 64-bit Windows 8 (8.1) or 64-bit Windows 10",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870",
      "storage": "35 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7, 64-bit Windows 8 (8.1) or 64-bit Windows 10",
      "processor": "Intel CPU Core i7 3770 3.4 GHz / AMD CPU AMD FX-8350 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 770 / AMD GPU Radeon R9 290",
      "storage": "35 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-witcher-3-wild-hunt-hearts-of-stone": {
    "minimum": {
      "os": "64-bit Windows 7 or 64-bit Windows 8 (8.1)",
      "processor": "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7 or 64-bit Windows 8 (8.1)",
      "processor": "Intel CPU Core i7 3770 3.4 GHz / AMD CPU AMD FX-8350 4 GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GPU GeForce GTX 770 / AMD GPU Radeon R9 290",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "thronebreaker-the-witcher-tales": {
    "minimum": {
      "os": "7 / 8 / 8.1 /10 (64bit)",
      "processor": "Intel Celeron G1820 | AMD A4-7300",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GT 730 | Radeon R7 240",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "7 / 8 / 8.1 /10 (64bit)",
      "processor": "Intel Core i3 6100 | AMD FX-6300",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 | AMD Radeon R7 265",
      "storage": "8 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "fallout-76": {
    "minimum": {
      "os": "Windows 8.1/10 (64-bit versions)",
      "processor": "Intel Core i5-6600k 3.5 GHz /AMD Ryzen 3 1300X 3.5 GHz or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 780 3GB /AMD Radeon R9 285 2GB or equivalent",
      "storage": "96 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1/10 (64-bit versions)",
      "processor": "Intel Core i7-4790 3.6 GHz /AMD Ryzen 5 1500X 3.5 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 4GB /AMD R9 290X 4GB",
      "storage": "96 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "the-elder-scrolls-v-skyrim": {
    "minimum": {
      "os": "Windows 7/Vista/XP PC (32 or 64 bit)",
      "processor": "Dual Core 2.0GHz or equivalent processor",
      "memory": "2GB System RAM",
      "storage": "6GB free HDD Space",
      "graphics": "Direct X 9.0c compliant video card with 512 MB of RAM"
    },
    "recommended": {
      "processor": "Quad-core Intel or AMD CPU",
      "memory": "4GB System RAM",
      "graphics": "DirectX 9.0c compatible NVIDIA or AMD ATI video card with 1GB of RAM (Nvidia GeForce GTX 260 or higher; ATI Radeon 4890 or higher)"
    },
    "requirementsSource": "Steam"
  },
  "mount-blade-warband": {
    "minimum": {
      "os": "Windows XP",
      "processor": "Intel Pentium 4 2.0 GHz or AMD 2.5 GHz",
      "memory": "512MB RAM",
      "graphics": "3D graphics card with 64MB RAM",
      "storage": "100 MB available space"
    },
    "recommended": {
      "os": "Windows XP or greater",
      "processor": "Intel Core Duo 2.0 GHz or AMD Athlon 64 X2 3600+",
      "memory": "1GB RAM",
      "graphics": "NVIDIA GeForce FX 5200, ATI Radeon 9600, or better",
      "storage": "100MB available space"
    },
    "requirementsSource": "Steam"
  },
  "mount-blade-ii-bannerlord": {
    "minimum": {
      "os": "Windows 7 (64-bit only)",
      "processor": "Intel Core i3-8100 / AMD Ryzen 3 1200 / Snapdragon X Elite",
      "memory": "6 GB RAM",
      "graphics": "Intel UHD Graphics 630 / NVIDIA GeForce GTX 660 2GB / AMD Radeon HD 7850 2GB",
      "storage": "60 GB available space",
      "additionalNotes": "Integrated GPUs require additional 2GB of system RAM."
    },
    "recommended": {
      "os": "Windows 10 (64-bit only)",
      "processor": "Intel Core i5-9600K / AMD Ryzen 5 3600X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "banner-saga": {
    "minimum": {
      "os": "Windows 7 SP1",
      "memory": "2 GB RAM",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "memory": "4 GB RAM",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "banner-saga-2": {
    "minimum": {
      "os": "Windows 10",
      "memory": "2 GB RAM",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "memory": "4 GB RAM",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "banner-saga-3": {
    "minimum": {
      "os": "Windows 7 SP1",
      "memory": "2 GB RAM",
      "storage": "8 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "memory": "4 GB RAM",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-x-x-2-hd-remaster": {
    "minimum": {
      "os": "Windows Vista or later",
      "processor": "2GHz Dual Core CPU",
      "memory": "1 GB RAM",
      "graphics": "NVIDIA Geforce 9600GT VRAM 512MB or later / ATI Radeon HD 2600XT VRAM 512MB or later",
      "storage": "37 GB available space"
    },
    "recommended": {
      "os": "Windows Vista or later",
      "processor": "2.4GHz quad-core CPU",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA Geforce GTX 450 / AMD Radeon HD 5750 with 512MB",
      "storage": "40 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xii-the-zodiac-age": {
    "minimum": {
      "os": "Windows 7-64bit or later",
      "processor": "Pentium G3260 @ 3.0GHz (2 cores)",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 or AMD equivalent w/ 2GB VRAM",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Expected Framerate: 30 FPS"
    },
    "recommended": {
      "os": "Windows 7-64bit or later",
      "processor": "Intel Core i5-4460 @ 3.2GHz (4 cores)",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 980 or AMD equivalent w/ 4GB VRAM",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Expected Framerate: 60 FPS. Screen resolution: 1920x1080. Depending on the monitor and PC graphics card environment and setup used, this title can expand its display resolution to 4K. However, please be aware that 4K resolutions are not officially supported."
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xiii": {
    "minimum": {
      "os": "Windows XP SP2 or later",
      "processor": "2GHz Dual Core CPU",
      "memory": "1 GB RAM",
      "graphics": "NVIDIA Geforce 8 Series/ ATI Radeon HD 2000 series VRAM 256MB or later",
      "directX": "Version 9.0c",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows Vista/ 7/ 8",
      "processor": "Intel Core 2 Quad (2.66 GHz)/ AMD Phenom II X4 (2.8 GHz) processor",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA Geforce GTX 460/ ATI Radeon HD 5870",
      "directX": "Version 9.0c",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "final-fantasy-xiii-2": {
    "minimum": {
      "os": "Windows XP SP2 or later",
      "processor": "2GHz Dual Core CPU",
      "memory": "1500 MB RAM",
      "graphics": "NVIDIA Geforce 8 Series/ ATI Radeon HD 4000 series VRAM 256MB or later",
      "directX": "Version 9.0c",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows Vista/ 7/ 8",
      "processor": "Intel Core 2 Quad (2.66 GHz)/ AMD Phenom II X4 (2.8 GHz) processor",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA Geforce GTX 460/ ATI Radeon HD 5870",
      "directX": "Version 9.0c",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lightning-returns-final-fantasy-xiii": {
    "minimum": {
      "os": "Windows XP SP2 or later",
      "processor": "2GHz Dual Core CPU",
      "memory": "1500 MB RAM",
      "graphics": "NVIDIA Geforce 8800GT / ATI Radeon HD 4770 VRAM 512MB or later",
      "directX": "Version 9.0c",
      "storage": "22 GB available space"
    },
    "recommended": {
      "os": "Windows Vista/ 7/ 8",
      "processor": "Intel Core 2 Quad (2.66 GHz)/ AMD Phenom II X4 (2.8 GHz) processor",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA Geforce GTX 460/ ATI Radeon HD 5770",
      "directX": "Version 9.0c",
      "storage": "22 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "god-eater-3": {
    "minimum": {
      "os": "Windows 7 64-bit, SP1",
      "processor": "Intel Core i5-3470 or AMD FX-8120",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 760 or Radeon R9 290X",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7-3770 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 970 or Radeon R9 fury",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "valkyria-chronicles": {
    "minimum": {
      "os": "Windows Vista/Windows 7",
      "processor": "Intel Core2 Duo @ 2.0GHz (or equivalent)",
      "memory": "2 GB RAM",
      "graphics": "NVIDIA GeForce GTS 240 (or equivalent)",
      "storage": "25 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Intel Core2 Duo @ 2.8GHz (or equivalent)",
      "memory": "3 GB RAM",
      "graphics": "NVIDIA GeForce GTX 280 (or equivalent)",
      "storage": "25 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "valkyria-chronicles-4": {
    "minimum": {
      "os": "Microsoft Windows 7 64-bit",
      "processor": "Intel Core i3 6100 or equivalent AMD",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce 650Ti 2GB",
      "directX": "Version 9.0c",
      "storage": "36 GB available space",
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "recommended": {
      "additionalNotes": "Microsoft no longer supports Windows 10 or older versions"
    },
    "requirementsSource": "Steam"
  },
  "metal-gear-solid-3-snake-eater": {
    "minimum": {
      "os": "Windows 10(64-bit OS required)",
      "processor": "Intel(R) Core(TM) i5-7500",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Xinput Controller required"
    },
    "recommended": {
      "os": "Windows 10(64-bit OS required)",
      "processor": "Intel(R) Core(TM) i5-7600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 980",
      "directX": "Version 11",
      "storage": "15 GB available space",
      "additionalNotes": "Xinput Controller required"
    },
    "requirementsSource": "Steam"
  },
  "psychonauts": {
    "minimum": {
      "os": "Windows 98 SE/2000/XP",
      "processor": "1.0 GHz Pentium(R) III and AMD Athlon(tm)",
      "memory": "256 MB of RAM",
      "graphics": "64 MB GeForce (tm) 3 or higher or ATI(R) Radeon 8500 or higher (except GeForce 4 MX and Go series)",
      "directX": "version 9.0 or higher (included with game)",
      "storage": "3.75 GB minimum hard drive space"
    },
    "recommended": {
      "os": "Windows 2000/XP",
      "processor": "2.0 GHz Pentium(R) IV and AMD Athlon(tm)",
      "memory": "512 MB of RAM",
      "graphics": ", 128 MB GeForce FX 5600 or higher or ATI(R) Radeon 9600 or higher",
      "directX": "version 9.0 or higher (included with game)",
      "storage": "6.0 GB minimum hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "psychonauts-2": {
    "minimum": {
      "os": "Windows 7 (64 bit)",
      "processor": "Intel Core i3-3225, AMD Phenom II X6 1100T",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1050, AMD Radeon RX 560",
      "directX": "Version 11",
      "storage": "30 GB available space",
      "additionalNotes": "2 GB video memory"
    },
    "recommended": {
      "os": "Windows 10 (64 bit)",
      "processor": "Intel Core i7-7700K, Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060, AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "30 GB available space",
      "additionalNotes": "6 GB video memory"
    },
    "requirementsSource": "Steam"
  },
  "kena-bridge-of-spirits": {
    "minimum": {
      "os": "64-bit Windows 7/8.1/10",
      "processor": "AMD FX-6100/Intel i3-3220 or Equivalent",
      "memory": "12 GB RAM",
      "graphics": "AMD Radeon R7 360 2GB/NVIDIA GeForce GTX 650 Ti 2GB or Equivalent",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "64-bit Windows 7/8.1/10",
      "processor": "AMD Ryzen 5 2600X/Intel i7-6700K or Equivalent",
      "memory": "16 GB RAM",
      "graphics": "AMD Radeon RX Vega 56 8GB/ Nvidia GeForce GTX 1070 8GB or Equivalent",
      "directX": "Version 12",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "stray": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300 | AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB",
      "directX": "Version 12",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 | AMD Ryzen 5 2600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 780, 3 GB | AMD Radeon R9 290X, 4 GB",
      "directX": "Version 12",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "journey": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3-2120 | AMD FX-4350",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTS 450 | AMD Radeon HD 5750",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "what-remains-of-edith-finch": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i3 2125 3.30 GHz or later",
      "memory": "2 GB RAM",
      "graphics": "GeForce GTX 750/AMD Radeon 7790 or later",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "firewatch": {
    "minimum": {
      "os": "Windows 7 or higher 64bit",
      "processor": "Intel Core i3 2.00 GHz or AMD equivalent",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce 450 or higher with 1GB Memory",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "detroit-become-human": {
    "minimum": {
      "os": "Windows 10 (64 bit)",
      "processor": "Intel Core i5-2300 @ 2.8 GHz or AMD Ryzen 3 1200 @ 3.1GHz or AMD FX-8350 @ 4.2GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 780 or AMD HD 7950 with 3GB VRAM minimum (Support of Vulkan 1.1 required)",
      "storage": "55 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64 bit)",
      "processor": "Intel Core i5-6600 @ 3.3 GHz or AMD Ryzen 3 1300 X @ 3.4 GHz",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 or AMD Radeon RX 580 with 4GB VRAM minimum (Support of Vulkan 1.1 required)",
      "storage": "55 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "heavy-rain": {
    "minimum": {
      "os": "Windows 7 or later (64 bit)",
      "processor": "Intel Core i5-4430 @ 3.0 GHz or AMD FX-6300 @ 3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 with 2GB VRAM or AMD Radeon HD 7870 with 2GB VRAM",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "720p, 30 FPS"
    },
    "recommended": {
      "os": "Windows 7 or later (64 bit)",
      "processor": "Intel Core i5-6600K @ 3.5GHz or AMD Ryzen 3 1300X @ 3.4GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 with 4GB VRAM or AMD Radeon R9 390 with 4GB VRAM",
      "directX": "Version 11",
      "storage": "35 GB available space",
      "additionalNotes": "1080p, 60 FPS"
    },
    "requirementsSource": "Steam"
  },
  "beyond-two-souls": {
    "minimum": {
      "os": "Windows 7 or later (64 bit)",
      "processor": "Intel Core i5-4430 @ 3.0 GHz or AMD FX-6300 @ 3.5 GHz",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 with 2GB VRAM or AMD Radeon HD 7870 with 2GB VRAM",
      "directX": "Version 11",
      "storage": "49 GB available space",
      "additionalNotes": "720p, 30 FPS"
    },
    "recommended": {
      "os": "Windows 7 or later (64 bit)",
      "processor": "Intel Core i5-6600K @ 3.5GHz or AMD Ryzen 3 1300X @ 3.4GHz",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 with 4GB VRAM or AMD Radeon R9 390 with 4GB VRAM",
      "directX": "Version 11",
      "storage": "49 GB available space",
      "additionalNotes": "1080p, 60 FPS"
    },
    "requirementsSource": "Steam"
  },
  "life-is-strange": {
    "minimum": {
      "os": "Windows Vista",
      "processor": "Dual Core 2.0GHz or equivalent",
      "memory": "2 GB RAM",
      "graphics": "ATI or NVidia card w/ 512 MB RAM (not recommended for Intel HD Graphics cards)",
      "directX": "Version 9.0",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 7",
      "processor": "Dual Core 3.0GHz or equivalent",
      "memory": "2 GB RAM",
      "graphics": "ATI or NVidia card w/ 1024 MB RAM (NVIDIA GeForce GTX 260 or ATI HD 4890)",
      "directX": "Version 9.0",
      "storage": "14 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "life-is-strange-2": {
    "minimum": {
      "os": "Windows 7 or above (64-bit Operating System Required)",
      "processor": "Intel Core i3-2100 (3.1GHz) or AMD Phenom X4 945 (3.0GHz)",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce GTX 650 2GB or AMD Radeon HD 7770 2GB",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Please note that 32-bit operating systems will not be supported"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5 3470, (3.20 Ghz) or AMD FX-8350, (4.00 Ghz)",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 970 4GB or AMD Radeon R9 280X 3GB",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "Please note that 32-bit operating systems will not be supported"
    },
    "requirementsSource": "Steam"
  },
  "life-is-strange-true-colors": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Phenom II X4 965, 3.40 GHz / Intel Core i5-2300, 2.80 GHz",
      "memory": "6 GB RAM",
      "graphics": "Radeon HD 7790, 2 GB / GeForce GTX 750Ti, 2 GB",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "AMD FX-8350, 4.00 GHz / Intel Core i5-3470, 3.20 GHz",
      "memory": "8 GB RAM",
      "graphics": "Radeon RX 590, 8 GB / GeForce GTX 1060, 6 GB",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "life-is-strange-double-exposure": {
    "minimum": {
      "os": "Windows 10 / 11 64-bit",
      "processor": "Intel Core i5-2400 / AMD FX-6300",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960, 4 GB / AMD Radeon RX 470, 4GB",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "1080p @ 30fps. SSD Recommended."
    },
    "recommended": {
      "os": "Windows 10 / 11 64-bit",
      "processor": "Intel Core i7-7700K / AMD Ryzen 5 3600",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2080 Super, 8GB / AMD Radeon RX 6700 XT, 12GB",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "1080p @ 60fps. SSD Recommended."
    },
    "requirementsSource": "Steam"
  },
  "the-quarry": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "AMD FX-8350 \\ Intel i5-3570",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 780 / Radeon RX 470",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "AMD Ryzen 7-3800XT \\ Intel i9-10900K",
      "memory": "16 GB RAM",
      "graphics": "Nvidia RTX 2060 / Radeon RX 5700",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "house-of-ashes": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-4690K or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 960, 4 GB or AMD Radeon R9 380, 4 GB",
      "directX": "Version 11",
      "storage": "65 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce 2060 6 GB or AMD Radeon RX Vega 56, 8 GB",
      "directX": "Version 11",
      "storage": "65 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "little-hope": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-3470 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon HD 8570",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5- 8400 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "man-of-medan": {
    "minimum": {
      "os": "Windows 7 64-bit",
      "processor": "Intel Core i5-3470 or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon HD 7870",
      "directX": "Version 11",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"Low\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required."
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5- 8400 or AMD Ryzen 5 1600",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 11",
      "storage": "80 GB available space",
      "additionalNotes": "Estimated performance: 1080p/60fps with graphics settings at \"High\". Framerate might drop in graphics-intensive scenes. - 64-bit processor and operating system are required. - Windows 10 (Version 1809 or later) and a 4GB VRAM GPU (graphics board or video card) are required for DirectX 12 API."
    },
    "requirementsSource": "Steam"
  },
  "the-devil-in-me": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-4690K or AMD FX-8350",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 960, 4 GB or AMD Radeon R9 380, 4 GB",
      "directX": "Version 11",
      "storage": "65 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 or AMD Ryzen 5 1600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GeForce 2060 6 GB or AMD Radeon RX Vega 56, 8 GB",
      "directX": "Version 11",
      "storage": "65 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "insurgency": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core 2 Duo E6600 or AMD Phenom X3 8750 processor or better",
      "memory": "4 GB RAM",
      "graphics": "Video card must be 512 MB or more and should be a DirectX 9-compatible with support for Pixel Shader 3.0",
      "storage": "10 GB HD space",
      "directX": "9.0c"
    },
    "recommended": {
      "memory": "8 GB RAM",
      "graphics": "Video card 2048 MB or more",
      "storage": "10 GB HD space on a SSD"
    },
    "requirementsSource": "Steam"
  },
  "post-scriptum": {
    "minimum": {
      "os": "Windows 10 (x64)",
      "processor": "Intel i3 9th gen or AMD Ryzen 3 3300X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1080 or Radeon RX 6600 with at least 8GB of VRAM",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "To fully experience our virtual battlefield, a microphone is strongly advised."
    },
    "recommended": {
      "os": "Windows 10 (x64)",
      "processor": "Intel i5 11th gen or AMD Ryzen 5 7600",
      "memory": "32 GB RAM",
      "graphics": "Nvidia GTX 3070 or Radeon 6800 with at least 8GB of VRAM",
      "directX": "Version 12",
      "storage": "100 GB available space",
      "additionalNotes": "To fully experience our virtual battlefield, a microphone is strongly advised."
    },
    "requirementsSource": "Steam"
  },
  "hell-let-loose": {
    "minimum": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-6600/AMD Ryzen 3 1300X",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 960 4GB/AMD Radeon R9 380 4GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64bit",
      "processor": "Intel Core i5-8400/AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB /AMD Radeon RX 590 8GB",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "rising-storm-2-vietnam": {
    "minimum": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i3 @ 2.5GHz or AMD Phenom @ 2.5GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 or ATI Radeon HD 5850",
      "directX": "Version 11",
      "storage": "60 GB available space",
      "additionalNotes": "UNSUPPORTED HARDWARE: 32-bit Operating Systems"
    },
    "recommended": {
      "os": "Windows 10 (64-bit versions only)",
      "processor": "Intel Core i5 @ 3.2GHz or AMD @ 4.0GHz or better",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD R9 270X or better",
      "directX": "Version 11",
      "storage": "60 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "zero-hour": {
    "minimum": {
      "os": "Windows 7/8/10 (64bit versions required)",
      "processor": "Intel Core i3-7100 or AMD Ryzen 3 1200",
      "memory": "12 GB RAM",
      "graphics": "Nvidia Geforce GTX 750TI 2GB or AMD R7 260X 2GB",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "recommended": {
      "os": "Windows 7/8/10 (64bit versions required)",
      "processor": "Intel Core i7-4770K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "Nvidia Geforce GTX 960 4GB or AMD R9 290 4GB",
      "directX": "Version 11",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ground-branch": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-9400F / AMD Ryzen 5 2600",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "SSD recommended"
    },
    "recommended": {
      "os": "Windows 11 64-bit",
      "processor": "Intel Core i5-12600K / AMD Ryzen 5 5600X",
      "memory": "32 GB RAM",
      "graphics": "NVIDIA GeForce RTX 4070 / AMD Radeon RX 7800 XT",
      "directX": "Version 11",
      "storage": "40 GB available space",
      "additionalNotes": "SSD required"
    },
    "requirementsSource": "Steam"
  },
  "six-days-in-fallujah": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i5 7th generation or AMD Ryzen 5-2600",
      "memory": "12 GB RAM",
      "graphics": "Nvidia GTX 1060 (6GB) or AMD 580 (6GB)",
      "directX": "Version 12",
      "storage": "22 GB available space"
    },
    "recommended": {
      "os": "Windows 11",
      "processor": "Intel i7-9700 or AMD Ryzen 7-3700x",
      "memory": "12 GB RAM",
      "graphics": "Nvidia RTX 3070 or AMD RX-6800",
      "directX": "Version 12",
      "storage": "22 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "halo-infinite": {
    "minimum": {
      "os": "Windows 10 RS5 x64",
      "processor": "AMD Ryzen 5 1600 or Intel i5-4440",
      "memory": "8 GB RAM",
      "graphics": "AMD RX 570 or Nvidia GTX 1050 Ti",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "recommended": {
      "os": "Windows 10 19H2 x64",
      "processor": "AMD Ryzen 7 3700X or Intel i7-9700k",
      "memory": "16 GB RAM",
      "graphics": "Radeon RX 5700 XT or Nvidia RTX 2070",
      "directX": "Version 12",
      "storage": "50 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "halo-the-master-chief-collection": {
    "minimum": {
      "os": "Windows 7",
      "processor": "AMD Phenom II X4 960T ; Intel i3550",
      "graphics": "AMD HD 6850 ; NVIDIA GeForce GTS 450",
      "directX": "Version 11",
      "storage": "43 GB available space",
      "additionalNotes": "Direct3D feature Level 11.1"
    },
    "requirementsSource": "Steam"
  },
  "splitgate": {
    "minimum": {
      "os": "64-bit Windows 7, Windows 8.1, Windows 10",
      "processor": "Any dual core CPU",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 1GB",
      "directX": "Version 11",
      "storage": "15 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "splitgate-2": {
    "minimum": {
      "os": "Windows 10 64 Bit",
      "processor": "Intel Core i3-6100 / Core i5-2500K or AMD Ryzen 3 1200",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1050",
      "directX": "Version 11"
    },
    "recommended": {
      "os": "Windows 10 64 Bit or Windows 11 64 Bit",
      "processor": "Intel Core i5-6600K / Core i7-4770 or AMD Ryzen 5 1400",
      "memory": "12 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 or AMD Radeon RX 580",
      "directX": "Version 11"
    },
    "requirementsSource": "Steam"
  },
  "paladins": {
    "minimum": {
      "os": "Windows 7 64-bit or newer",
      "processor": "Core 2 Duo 2.4 GHz or Athlon X2 2.7 GHz",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GeForce 8800 GT",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 8/10 64-bit (latest Service Pack)",
      "processor": "Intel Core i5-750, 2.67 GHz / AMD Phenom II X4 965, 3.4 GHz",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 or ATI Radeon HD 7950",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "rogue-company": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel(R) Core i5-2320",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 555",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i7 3.20 ghz 12",
      "memory": "16 GB RAM",
      "graphics": "GTX 960",
      "storage": "20 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "battlebit-remastered": {
    "minimum": {
      "os": "Windows 10 (x64) - Windows 11 (x64)",
      "processor": "Intel Core i5-2310",
      "memory": "6 GB RAM",
      "graphics": "Geforce GTS 450 or equivalent or better",
      "directX": "Version 11",
      "storage": "2 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (x64) - Windows 11 (x64)",
      "processor": "Intel Core i5 4th Generation and above",
      "memory": "8 GB RAM",
      "graphics": "Geforce GTX 600 Series or equivalent or better",
      "directX": "Version 11",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-4-modern-warfare": {
    "minimum": {
      "directX": "Microsoft DirectX 9.0c (included)",
      "processor": "Intel Pentium 4 2.4 Ghz / AMD(R) 64 (TM) 2800+ / Intel and AMD 1.8 Ghz Dual Core Processor or better supported",
      "memory": "512MB RAM (Windows XP), 768MB RAM (Vista)",
      "graphics": "NVIDIA Geforce 6600 or better or ATI Radeon 9800Pro or better",
      "storage": "8GB of free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-modern-warfare-2": {
    "minimum": {
      "os": "Microsoft Windows XP or Windows Vista (Windows 95/98/ME/2000 are unsupported)",
      "processor": "Intel Pentium 4 3.2 GHz or AMD Athlon 64 3200+ processor or better supported",
      "memory": "1 GB RAM",
      "graphics": "256 MB NVIDIA GeForce 6600GT or better or ATI Radeon 1600XT or better",
      "directX": "Microsoft DirectX(R) 9.0c",
      "storage": "12GB of free hard drive space"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-modern-warfare-3": {
    "minimum": {
      "os": "Windows XP/ Windows Vista / Windows 7",
      "processor": "Intel Core 2 Duo E6600 or AMD Phenom X3 8750 processor or better",
      "memory": "2 GB RAM",
      "graphics": "Shader 3.0 or better 256 MB NVIDIA GeForce 8600GT / ATI Radeon X1950 or better",
      "directX": "Version 9.0c",
      "storage": "16 GB available space",
      "additionalNotes": "Broadband connection and service required for Multiplayer Connectivity. Internet connection required for activation."
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops": {
    "minimum": {
      "os": "Windows Vista / XP / 7",
      "processor": "Intel Core2 Duo E6600 or AMD Phenom X3 8750 or better",
      "memory": "2GB",
      "graphics": "Shader 3.0 or better 256MB NVIDIA GeForce 8600GT / ATI Radeon X1950Pro or better",
      "directX": "DirectX 9.0c",
      "storage": "12GB*"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops-ii": {
    "minimum": {
      "os": "Windows Vista SP2 or Windows 7. Windows XP is not supported",
      "processor": "Intel Core2 Duo E8200 2.66 GHz or AMD Phenom X3 8750 2.4 GHz",
      "memory": "2 GB for 32-bit OS or 4 GB for 64-bit OS",
      "graphics": "Nvidia GeForce 8800GT 512 MB or ATI Radeon HD 3870 512 MB",
      "directX": "Version 9.0c",
      "storage": "16 GB"
    },
    "requirementsSource": "Steam"
  },
  "call-of-duty-black-ops-iii": {
    "minimum": {
      "os": "Windows 7 64-Bit / Windows 8 64-Bit / Windows 8.1 64-Bit",
      "processor": "Intel Core i3-530 @ 2.93 GHz / AMD Phenom II X4 810 @ 2.60 GHz",
      "memory": "6 GB RAM",
      "graphics": "NVIDIA GeForce GTX 470 @ 1GB / ATI Radeon HD 6970 @ 1GB",
      "directX": "Version 11",
      "storage": "100 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dota-underlords": {
    "minimum": {
      "os": "64-bit Windows 7 / 8 / 10",
      "processor": "Intel i5, 2.4 Ghz or better",
      "memory": "4 GB RAM",
      "graphics": "Integrated HD Graphics 520 w/128 MB or better",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "victoria-3": {
    "minimum": {
      "os": "Windows 10 Home 64 Bit",
      "processor": "Intel Core i5-3470 | AMD FX 9370 (AVX support required)",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660 (2GB) | AMD Radeon R7 370 (2GB) or Intel Iris Xe Graphics or AMD Radeon Vega 8",
      "storage": "10 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64 Bit or Windows 11",
      "processor": "Intel Core i5-6600K | AMD Ryzen 5 2600X (AVX support required)",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 1660 (6GB) | AMD Radeon RX 5600 XT (6GB) | Intel Arc A580 (8GB)",
      "storage": "10 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "rocket-league": {
    "minimum": {
      "os": "Windows 7 (64 bit) or Newer (64 bit) Windows OS",
      "processor": "2.5 GHz Dual core",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce 760, AMD Radeon R7 270X, or better",
      "directX": "Version 11",
      "storage": "20 GB available space"
    },
    "recommended": {
      "os": "Windows 7 (64 bit) or Newer (64 bit) Windows OS",
      "processor": "3.0+ GHz Quad core",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060, AMD Radeon RX 470, or better",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Gamepad or Controller Recommended"
    },
    "requirementsSource": "Steam"
  },
  "fall-guys": {
    "minimum": {
      "os": "Windows 10 64bit only",
      "processor": "Intel Core i5 or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 660 or AMD Radeon HD 7950",
      "storage": "2 GB available space",
      "additionalNotes": "Gamepad Recommended"
    },
    "requirementsSource": "Steam"
  },
  "among-us": {
    "minimum": {
      "os": "Windows 10 x32bit",
      "processor": "INTEL i3-4330",
      "memory": "1 GB RAM",
      "graphics": "INTEL HD Graphics 4600"
    },
    "recommended": {
      "os": "Windows 10 x64bit",
      "processor": "INTEL i3-4330",
      "memory": "4 GB RAM",
      "graphics": "Nvidia GTX 650"
    },
    "requirementsSource": "Steam"
  },
  "pummel-party": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Dual Core 2.4Ghz",
      "memory": "3 GB RAM",
      "graphics": "GeForce 8800 GT / AMD HD 6850 / Intel HD Graphics 4400 or above",
      "directX": "Version 11",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "ultimate-chicken-horse": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "1.5GHZ +",
      "memory": "2 GB RAM",
      "graphics": "512 MB VRAM Intel HD 4000 / GeForce 200 Series / Radeon HD 4000 Series",
      "directX": "Version 9.0c",
      "storage": "2 GB available space",
      "additionalNotes": "Broadband internet is required for online play."
    },
    "recommended": {
      "os": "Windows 7 or later",
      "processor": "Dual Core 2.3 GHZ",
      "memory": "4 GB RAM",
      "graphics": "1024 MB VRAM",
      "directX": "Version 9.0",
      "storage": "2 GB available space",
      "additionalNotes": "Broadband internet is required for online play."
    },
    "requirementsSource": "Steam"
  },
  "overcooked": {
    "minimum": {
      "os": "Windows 7 (32-bit)",
      "processor": "Dual Core 2.4Ghz",
      "memory": "2 GB RAM",
      "graphics": "GeForce 8800 GT / AMD HD 6850 / Intel HD Graphics 4400 or above",
      "directX": "Version 11",
      "storage": "750 MB available space",
      "additionalNotes": "Gamepads Recommended"
    },
    "requirementsSource": "Steam"
  },
  "overcooked-2": {
    "minimum": {
      "os": "WIN7-64 bit",
      "processor": "Intel i3-2100 / AMD A8-5600k",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 630 / Radeon HD 6570",
      "directX": "Version 11",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Win7 -64 bit",
      "processor": "Intel i5-650 / AMD A10-5800K",
      "graphics": "Nvidia GeForce GTX 650 / Radeon HD 7510"
    },
    "requirementsSource": "Steam"
  },
  "moving-out": {
    "minimum": {
      "os": "Windows 7 SP1 (64-bit) or Windows 10 (64-bit)",
      "processor": "Intel Core2 Duo E8400 or AMD Phenom II X2 550",
      "memory": "4 GB RAM",
      "graphics": "Intel UHD 630 or Radeon Vega 8",
      "directX": "Version 12",
      "storage": "1 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel Pentium G4600 or AMD FX-4350",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 750 or Radeon R9 270X",
      "storage": "2 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "moving-out-2": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel Core i3-550 or AMD Phenom II X4 965",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTS 450, 1 GB or AMD Radeon HD 5770, 1 GB or Intel HD Graphics 630",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "1080p @ 30 FPS"
    },
    "recommended": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel Core i5-2300 or AMD FX-6350",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660, 2 GB or AMD Radeon HD 7850, 2 GB or Intel Arc A380, 6 GB",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "1080p @ 60 FPS"
    },
    "requirementsSource": "Steam"
  },
  "party-animals": {
    "minimum": {
      "os": "Windows 10, 64-bit / Windows 11, 64-bit",
      "processor": "Intel Core i5 / AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 750-Ti / AMD RX 550, 2GB VRam",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "recommended": {
      "os": "Windows 10, 64-bit / Windows 11, 64-bit",
      "processor": "Intel Core i5 7500K / AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1060 / AMD RX 580, 4GB VRam / Intel Arc A380",
      "directX": "Version 11",
      "storage": "12 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "lethal-league-blaze": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i3 2.5GHz or AMD Phenom 2.5GHz",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 460 or ATI Radeon HD 5850",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "Intel onboard video cards are not recommended"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5 3.2GHz or AMD 4.0GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 or AMD R9 270X or better",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "Intel onboard video cards are not recommended"
    },
    "requirementsSource": "Steam"
  },
  "golf-with-your-friends": {
    "minimum": {
      "os": "Windows 7 SP1 (64-bit) or Windows 10 (64-bit)",
      "processor": "Intel i3-2100 / AMD FX-6300 @3.1GHz or higher",
      "memory": "2 GB RAM",
      "graphics": "GTX 460 / Radeon 6870 / Intel HD Graphics 630",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit)",
      "processor": "Intel i5-6600 3.3GHz / AMD FX 8350 4.0GHz",
      "memory": "4 GB RAM",
      "graphics": "GTX 960 4GB VRAM / AMD R9 280 3GB VRAM",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "tabletop-simulator": {
    "minimum": {
      "os": "Windows 10 64-bit 21H1+.",
      "processor": "SSE2 instruction set support.",
      "memory": "4 GB RAM",
      "graphics": "Graphics card with DX10 (shader model 4.0) capabilities.",
      "directX": "Version 10",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2 Ghz Dual Core or higher",
      "memory": "512 MB RAM",
      "storage": "650 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-2": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2 Ghz Dual Core or higher",
      "memory": "512 MB RAM",
      "storage": "600 MB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-3": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2 Ghz Dual Core or higher",
      "memory": "4 GB RAM",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-4": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.0 Ghz Quad Core or higher",
      "memory": "4 GB RAM",
      "storage": "1 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-5": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-6": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-7": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-8": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-9": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "jackbox-party-pack-10": {
    "minimum": {
      "os": "Windows 7+",
      "processor": "2.66 Ghz Core 2 Duo or Greater",
      "memory": "4 GB RAM",
      "graphics": "GeForce 500+ / Radeon 5000+ or Greater",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1+",
      "processor": "2.33 GHz Quad Core or Greater",
      "memory": "8 GB RAM",
      "graphics": "GeForce 600+ / Radeon 6000+",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "we-were-here": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "recommended": {
      "os": "Windows 11 64 bit",
      "processor": "Intel Core i5-4460",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1660TI or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "requirementsSource": "Steam"
  },
  "we-were-here-too": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "recommended": {
      "os": "Windows 11 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1660TI or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "requirementsSource": "Steam"
  },
  "we-were-here-together": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "recommended": {
      "os": "Windows 11 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GTX 1660TI or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "requirementsSource": "Steam"
  },
  "we-were-here-forever": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i3 4000 series or equivalent",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GTX 750TI or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "25 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 970 or equivalent, integrated graphics not supported",
      "directX": "Version 12",
      "storage": "25 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "requirementsSource": "Steam"
  },
  "we-were-here-expeditions-the-friendship": {
    "minimum": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1060 6GB or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "recommended": {
      "os": "Windows 10 64 bit",
      "processor": "Intel Core i5 4000 series or equivalent",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GTX 1660TI or equivalent, integrated graphics not supported",
      "directX": "Version 11",
      "storage": "10 GB available space",
      "additionalNotes": "A working PC-compatible microphone"
    },
    "requirementsSource": "Steam"
  },
  "pacify": {
    "minimum": {
      "os": "Windows 10 - 64 bit or higher",
      "processor": "Intel i5 or AMD equivalent (AMD FX 8500+ Series)",
      "memory": "4 GB RAM",
      "graphics": "Graphics: GTX 1050 / RX 580 or equivalent (4 GB)",
      "directX": "Version 11",
      "storage": "7 GB available space",
      "additionalNotes": "Direct X 11 feature level 10 required to run."
    },
    "recommended": {
      "os": "Windows 10 - 64 bit or higher",
      "processor": "Intel i7 or AMD equivalent (AMD FX 9500+ Series)",
      "memory": "8 GB RAM",
      "graphics": "Graphics: GTX 1060 / RX 580 or equivalent (6 GB)",
      "directX": "Version 12",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "demonologist": {
    "minimum": {
      "os": "Windows 10, 64 Bit",
      "processor": "Intel i5 or new-gen i3 / AMD equivalent",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1060 6GB",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "SSD Required / Not compatible with Mac Products"
    },
    "recommended": {
      "os": "Windows 10, 64 Bit",
      "processor": "Intel i7 or AMD equivalent (AMD FX 9500+ Series)",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1660S",
      "directX": "Version 12",
      "storage": "20 GB available space",
      "additionalNotes": "SSD Required / Not compatible with Mac Products"
    },
    "requirementsSource": "Steam"
  },
  "forewarned": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel i3-6100 / AMD Ryzen 3 1200, FX4350 or greater",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 or AMD Radeon R9 290",
      "storage": "14 GB available space",
      "additionalNotes": "Lower specifications are acceptable for non-VR mode."
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel i5-4590 / AMD Ryzen 5 1500X or greater",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 970 or AMD Radeon R9 290",
      "storage": "14 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "labyrinthine": {
    "minimum": {
      "os": "Windows 7 - 64bit",
      "processor": "Intel i5 or AMD Equivalent",
      "memory": "6 GB RAM",
      "graphics": "ATI HD7900 series or Nvidia Equivalent.",
      "directX": "Version 11",
      "storage": "20 GB available space",
      "additionalNotes": "Please note, this is the lowest tested hardware that could run the game on medium without frame drops. Other cards may work but results will vary. Integrated graphics do not run the game."
    },
    "recommended": {
      "os": "Windows 10 - 64bit",
      "processor": "Intel i7 or AMD Equivalent",
      "memory": "16 GB RAM",
      "graphics": "GTX 1060 6GB or Equivelant.",
      "storage": "25 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "friday-the-13th-the-game": {
    "minimum": {
      "os": "Windows 7, Windows 8, Windows 10",
      "processor": "Intel Core i3-530 (2 * 2930), AMD Athlon II X2 270 (2 * 3400)",
      "memory": "4096 MB RAM",
      "graphics": "GeForce GTX 650 Ti (1024 MB), Radeon HD 7770 (1024 MB)",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "64-Bit Operating System and CPU required."
    },
    "recommended": {
      "os": "Windows 7, Windows 8, Windows 10",
      "processor": "Intel Core i3-3240 (2 * 3400), AMD Athlon X4 860K (4 * 3700)",
      "memory": "6144 MB RAM",
      "graphics": "GeForce GTX 750 Ti (2048 MB), Radeon R9 270X (2048 MB)",
      "directX": "Version 11",
      "storage": "4 GB available space",
      "additionalNotes": "64-Bit Operating System and CPU required."
    },
    "requirementsSource": "Steam"
  },
  "gunfire-reborn": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5-6400 / AMD FX-8320",
      "memory": "8 GB RAM",
      "graphics": "GTX 960 / R9 280",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-7500 / AMD Ryzen 5 1400",
      "memory": "8 GB RAM",
      "graphics": "GTX 1060 / R9 390",
      "directX": "Version 11",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "roboquest": {
    "minimum": {
      "os": "Windows 10",
      "processor": "i3 4130",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 660",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "i5 6500",
      "memory": "16 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060",
      "directX": "Version 11",
      "storage": "6 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "stationeers": {
    "minimum": {
      "os": "Windows 7+ 64-bit",
      "processor": "Intel Core i5 2500K or AMD equivalent",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GTX 660 2 GB or AMD equivalent",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i7 4790K or AMD equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 970 or AMD equivalent",
      "directX": "Version 11",
      "storage": "5 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "train-sim-world-4": {
    "minimum": {
      "os": "64-bit Windows 10 or Windows 11",
      "processor": "Intel Core i5-4690 @ 3.5 GHz or AMD Ryzen 5 1500X @ 3.7 GHz",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 750 Ti or AMD Radeon RX 460 with 2 GB VRAM or more",
      "directX": "Version 10",
      "storage": "80 GB available space",
      "additionalNotes": "Requires mouse and keyboard or Xbox Controller"
    },
    "recommended": {
      "os": "64-bit Windows 10 or Windows 11",
      "processor": "Intel Core i5-9600K @ 3.7 GHz or AMD Ryzen 5 3600 @ 3.6 GHz",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GeForce RTX 2060 6 GB or AMD Radeon RX 5700 with 8 GB VRAM or more",
      "directX": "Version 10",
      "storage": "80 GB available space",
      "additionalNotes": "Requires mouse and keyboard or Xbox Controller"
    },
    "requirementsSource": "Steam"
  },
  "bus-simulator-21": {
    "minimum": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i3-2120 / AMD Phenom II X4 830 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 760 (2GB VRAM) / AMD Radeon R9 280 (2GB VRAM) or higher",
      "directX": "Version 12",
      "storage": "18 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-Bit",
      "processor": "Intel Core i5-4440 / AMD FC-8140 or equivalent",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 1070 (8GB VRAM) / AMD Radeon RX Vega 56 (8GB VRAM) or higher",
      "directX": "Version 12",
      "storage": "18 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dirt-rally": {
    "minimum": {
      "os": "64bit Versions of Windows 7, Windows 8, Windows 10",
      "processor": "AMD FX Series or Intel Core i3 Series",
      "memory": "4 GB RAM",
      "graphics": "AMD HD5450 or Nvidia GT430 or Intel HD4000 with 1GB of VRAM (DirectX 11 graphics card required)",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Supported Graphics Cards: AMD HD5000 Series, HD6000 Series, HD7000 Series, R7 Series, R9 Series Nvidia GTX400 Series, GTX500 Series, GTX600 Series, GTX700 Series, GTX900 Series Intel HD4000 Series, HD5000 Series"
    },
    "recommended": {
      "os": "64bit Versions of Windows 7, Windows 8, Windows 10",
      "processor": "AMD FX-8150 or Intel Core i5 4670K",
      "memory": "8 GB RAM",
      "graphics": "AMD R9 290 or Nvidia GTX780",
      "directX": "Version 11",
      "storage": "50 GB available space",
      "additionalNotes": "Supported Graphics Cards: AMD HD5000 Series, HD6000 Series, HD7000 Series, R7 Series, R9 Series Nvidia GTX400 Series, GTX500 Series, GTX600 Series, GTX700 Series, GTX900 Series Intel HD4000 Series, HD5000 Series, HD6000 Series"
    },
    "requirementsSource": "Steam"
  },
  "dirt-4": {
    "minimum": {
      "os": "64bit Versions of Windows 7, Windows 8, Windows 10",
      "processor": "AMD FX Series or Intel Core i3 Series",
      "memory": "4 GB RAM",
      "graphics": "AMD HD5570 or NVIDIA GT440 with 1GB of VRAM (DirectX 11 graphics card required)",
      "storage": "50 GB available space",
      "additionalNotes": "Supported Graphics Cards: NVIDIA GT 440 or Above, GT 530 or Above, GT 630 or Above, GT 720 or Above, GTX 900 Series, GTX 1000 Series AMD HD 5570 or Above, HD 6570 or Above, HD 7570 or Above, R7 Series, R9 Series, RX Series"
    },
    "recommended": {
      "os": "64bit Versions of Windows 7, Windows 8, Windows 10",
      "processor": "Intel Core i5 4690 or AMD FX 8320",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 780 or AMD R9 390",
      "storage": "50 GB available space",
      "additionalNotes": "Supported Graphics Cards: NVIDIA GT 440 or Above, GT 530 or Above, GT 630 or Above, GT 720 or Above, GTX 900 Series, GTX 1000 Series AMD HD 5570 or Above, HD 6570 or Above, HD 7570 or Above, R7 Series, R9 Series, RX Series"
    },
    "requirementsSource": "Steam"
  },
  "f1-22": {
    "minimum": {
      "os": "Windows 10 64-bit (Version 1909) | For Ray Tracing or VR: Windows 10 64-bit (Version 2004)",
      "processor": "Intel Core i3-2130 or AMD FX 4300 |For VR: Intel Core i5-9600k or AMD Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GTX 1050 Ti or AMD RX 470 | For Ray Tracing: GeForce RTX 2060 or Radeon RX 6700 XT | For VR: NVIDIA GTX 1660 Ti or AMD RX 590",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "recommended": {
      "os": "Windows 10 64-bit (Version 1909) | For Ray Tracing or VR: Windows 10 64-bit (Version 2004)",
      "processor": "Intel Core i5 9600K or AMD Ryzen 5 2600X",
      "memory": "16 GB RAM",
      "graphics": "NVIDIA GTX 1660 Ti or AMD RX 590 | For Ray Tracing: GeForce RTX 3070 or Radeon RX 6800 | For VR: NVIDIA RTX 2070 or AMD RX 6700 XT",
      "directX": "Version 12",
      "storage": "80 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "motogp-22": {
    "minimum": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i3-4160 (2 * 3600) - AMD FX-4350 (4 * 4200) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GT 640 (2048 VRAM) - Radeon R7 250 (2048 VRAM) or equivalent",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "recommended": {
      "os": "Windows 8.1 64-Bit or later",
      "processor": "Intel Core i5-7600K (4 * 3800) - AMD FX-9590 (8 * 4700) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 Ti (4096 VRAM) - Radeon RX 580 (8192 VRAM) or equivalent",
      "directX": "Version 11",
      "storage": "30 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "motogp-23": {
    "minimum": {
      "os": "Windows 8 x64",
      "processor": "Intel Core i5-4590 (4 * 3300) or equivalent | AMD FX-4350 (4 * 4200) equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 (2048 MB) | Radeon RX 460 (4096 MB)",
      "storage": "22 GB available space"
    },
    "recommended": {
      "os": "Windows 10 x64",
      "processor": "Intel Core i3-10100 (4 * 3600) or equivalent | AMD Ryzen 5 1500X (4 * 3500) or equivalent",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1660 Ti (6144 MB) | Radeon RX 5700 (8192 MB)",
      "storage": "22 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "nba-2k23": {
    "minimum": {
      "os": "Windows 7 64-bit, Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i3-2100 @ 3.10 GHz/ AMD FX-4100 @ 3.60 GHz or better",
      "memory": "4 GB RAM",
      "graphics": "NVIDIA GeForce GT 450 1GB/ ATI Radeon HD 7770 1 GB or better",
      "directX": "Version 11",
      "storage": "110 GB available space",
      "additionalNotes": "Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2012. In order to play NBA 2K23 on PC, you need a processor capable of supporting SSE 4.2 and AVX."
    },
    "recommended": {
      "os": "Windows 7 64-bit, Windows 8.1 64-bit or Windows 10 64-bit",
      "processor": "Intel Core i5-4430 @ 3 GHz/ AMD FX-8370 @ 3.4 GHz or better",
      "memory": "8 GB RAM",
      "graphics": "NVIDIA GeForce GTX 770 2GB/ ATI Radeon R9 270 2GB or better",
      "directX": "Version 11",
      "storage": "110 GB available space",
      "additionalNotes": "Dual-analog Gamepad recommended. Initial installation requires one-time internet connection for Steam authentication; software installations required (included with the game) include DirectX and Visual C++ Redistributable 2012. In order to play NBA 2K23 on PC, you need a processor capable of supporting SSE 4.2 and AVX."
    },
    "requirementsSource": "Steam"
  },
  "wwe-2k23": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "processor": "Intel Core i5-3550 / AMD FX 8150",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1060 / Radeon RX 480",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "SSD recommended, AVX - Compatible processor"
    },
    "recommended": {
      "os": "Windows 10 64-bit",
      "processor": "Intel i7-4790 / AMD FX 8350",
      "memory": "16 GB RAM",
      "graphics": "GeForce GTX 1070 / Radeon RX 580",
      "directX": "Version 12",
      "storage": "80 GB available space",
      "additionalNotes": "SSD recommended, AVX - Compatible processor"
    },
    "requirementsSource": "Steam"
  },
  "slay-the-spire-2": {
    "minimum": {
      "os": "Windows 10 (64-bit)",
      "processor": "Dual-core 2.0 GHz",
      "memory": "4 GB RAM",
      "graphics": "DirectX 12 or Vulkan compatible, 1 GB VRAM",
      "storage": "4 GB available space"
    },
    "recommended": {
      "os": "Windows 10 (64-bit)",
      "processor": "Quad-core 3.0 GHz",
      "memory": "8 GB RAM",
      "graphics": "DirectX 12 or Vulkan compatible, 2 GB VRAM",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "dredge": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i3-2100 | AMD Phenom II X4 965",
      "memory": "4 GB RAM",
      "graphics": "Nvidia 8800 GT 512MB | Radeon HD 6570 1GB",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "720p @ 30 FPS"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2550K | AMD FX-8370",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GTS 450 1GB | Radeon HD 5770 1GB",
      "directX": "Version 11",
      "storage": "2 GB available space",
      "additionalNotes": "1080p @ 60 FPS"
    },
    "requirementsSource": "Steam"
  },
  "outer-wilds": {
    "minimum": {
      "os": "Windows 10",
      "processor": "Intel Core i5-2300 | AMD FX-4350",
      "memory": "6 GB RAM",
      "graphics": "Nvidia GeForce GTX 660, 2 GB | AMD Radeon HD 7870, 2 GB",
      "storage": "8 GB available space",
      "additionalNotes": "Gamepad or Controller Recommended (Xbox and PS4 Natively Supported)"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-8400 | AMD Ryzen 5 2600X",
      "memory": "8 GB RAM",
      "graphics": "Nvidia GeForce GTX 1060 | AMD Radeon RX 580",
      "storage": "8 GB available space",
      "additionalNotes": "Gamepad or Controller Recommended (Xbox and PS4 Natively Supported)"
    },
    "requirementsSource": "Steam"
  },
  "return-of-the-obra-dinn": {
    "minimum": {
      "os": "Windows 7 or better",
      "processor": "2 GHz Intel i5 or better",
      "memory": "4 GB RAM",
      "graphics": "Discrete GPU",
      "storage": "2 GB available space",
      "additionalNotes": "Requires 720p or higher resolution and outputs 16:9 aspect only, letterboxed if necessary."
    },
    "requirementsSource": "Steam"
  },
  "papers-please": {
    "minimum": {
      "os": "Windows XP or later",
      "processor": "1.5 GHz Core2Duo",
      "memory": "2 GB RAM",
      "graphics": "OpenGL 1.4 or better",
      "storage": "100 MB available space",
      "additionalNotes": "Minimum 1280x720 screen resolution"
    },
    "requirementsSource": "Steam"
  },
  "inscryption": {
    "minimum": {
      "os": "Windows 7",
      "processor": "Intel Core i5-760 (4 * 2800); AMD Athlon II X4 645 AM3 (4 * 3100)",
      "memory": "4 GB RAM",
      "graphics": "GeForce GTX 550 Ti (3072 VRAM); Radeon HD 6850 (1024 VRAM)",
      "storage": "3 GB available space"
    },
    "recommended": {
      "os": "Windows 10",
      "processor": "Intel Core i5-3470 (4 * 3200); AMD FX-4350 (4 * 4200)",
      "memory": "8 GB RAM",
      "graphics": "GeForce GTX 1050 2048 VRAM; Radeon RX 460 4096 VRAM",
      "storage": "3 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "spiritfarer": {
    "minimum": {
      "os": "Microsoft Windows 7 SP1",
      "processor": "Dual Core 3.0 GHz Processor",
      "memory": "4 GB RAM",
      "graphics": "DirectX 10-compatible graphics card with at least 1GB of video memory",
      "directX": "Version 10",
      "storage": "7 GB available space"
    },
    "requirementsSource": "Steam"
  },
  "gris": {
    "minimum": {
      "os": "Windows 7 or later",
      "processor": "Intel Core2 Duo E6750 (2 * 2660) or equivalent / AMD Athlon 64 X2 Dual Core 5000+ (2 * 2600) or equivalent",
      "memory": "4 GB RAM",
      "graphics": "Geforce GT 430 (1024 MB) / Radeon HD 5570 (1024 MB)",
      "storage": "4 GB available space"
    },
    "requirementsSource": "Steam"
  }
};

/**
 * Helper to safely look up verified requirements for a given game slug or ID.
 */
export function getVerifiedSystemRequirements(slugOrId: string): SystemRequirements | undefined {
  return VERIFIED_SYSTEM_REQUIREMENTS[slugOrId];
}
