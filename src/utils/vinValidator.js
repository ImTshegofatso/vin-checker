/** VIN Validation Utilities
    Implements ISO 3779 standard validation with check digit verification
 */

const TRANSLITERATION = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9
};

const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

export const validateVIN = (vin) => {
  if (!vin || typeof vin !== 'string') {
    return { valid: false, error: 'VIN is required' };
  }

  const cleanVIN = vin.toUpperCase().trim().replace(/\s/g, '');
  
  if (cleanVIN.length !== 17) {
    return { valid: false, error: 'VIN must be exactly 17 characters' };
  }

  // Check for invalid characters (I, O, Q not allowed)
  if (/[IOQ]/.test(cleanVIN)) {
    return { valid: false, error: 'VIN cannot contain I, O, or Q' };
  }

  // Check for valid characters only
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(cleanVIN)) {
    return { valid: false, error: 'VIN contains invalid characters' };
  }

  // Check digit validation (9th position)
  const checkDigit = cleanVIN[8];
  let sum = 0;

  for (let i = 0; i < 17; i++) {
    const char = cleanVIN[i];
    let value;
    
    if (char >= '0' && char <= '9') {
      value = parseInt(char);
    } else {
      value = TRANSLITERATION[char];
      if (!value) {
        return { valid: false, error: 'Invalid character in VIN' };
      }
    }
    
    sum += value * WEIGHTS[i];
  }

  const calculatedCheckDigit = sum % 11;
  const expectedCheckDigit = calculatedCheckDigit === 10 ? 'X' : String(calculatedCheckDigit);

  if (checkDigit !== expectedCheckDigit) {
    return { 
      valid: false, 
      error: 'Invalid VIN check digit. This VIN may be fabricated or contain a typo.',
      details: { expected: expectedCheckDigit, received: checkDigit }
    };
  }

  // Extract VIN information
  return {
    valid: true,
    vin: cleanVIN,
    region: getRegion(cleanVIN[0]),
    country: getCountry(cleanVIN[0], cleanVIN[1]),
    manufacturer: getManufacturer(cleanVIN[0], cleanVIN[1], cleanVIN[2]),
    year: getModelYear(cleanVIN[9]),
    plant: cleanVIN[10],
    serialNumber: cleanVIN.slice(11)
  };
};

const getRegion = (char) => {
  const regions = {
    'A': 'Europe', 'B': 'Europe', 'C': 'Europe', 'D': 'Europe', 'E': 'Europe',
    'F': 'Europe', 'G': 'Europe', 'H': 'Europe',
    'J': 'Asia', 'K': 'Asia', 'L': 'Asia', 'M': 'Asia', 'N': 'Asia', 'P': 'Asia', 'R': 'Asia',
    'S': 'Europe', 'T': 'Europe', 'U': 'Europe', 'V': 'Europe', 'W': 'Europe', 'X': 'Europe',
    'Y': 'Europe', 'Z': 'Europe',
    '1': 'North America', '2': 'North America', '3': 'North America',
    '4': 'North America', '5': 'North America',
    '6': 'Oceania', '7': 'Oceania',
    '8': 'South America', '9': 'South America'
  };
  return regions[char] || 'Unknown';
};

const getCountry = (char1, char2) => {
  const countries = {
    '1A': 'USA', '1B': 'USA', '1C': 'USA', '1D': 'USA', '1E': 'USA', '1F': 'USA', '1G': 'USA',
    '1H': 'USA', '1J': 'USA', '1K': 'USA', '1L': 'USA', '1M': 'USA', '1N': 'USA',
    '2A': 'Canada', '2B': 'Canada', '2C': 'Canada', '2D': 'Canada', '2E': 'Canada', '2F': 'Canada',
    '2G': 'Canada', '2H': 'Canada', '2J': 'Canada', '2K': 'Canada', '2L': 'Canada', '2M': 'Canada',
    '3A': 'Mexico', '3B': 'Mexico', '3C': 'Mexico', '3D': 'Mexico', '3E': 'Mexico',
    'J0': 'Japan', 'J1': 'Japan', 'J2': 'Japan', 'J3': 'Japan', 'J4': 'Japan', 'J5': 'Japan',
    'JA': 'Japan', 'JB': 'Japan', 'JC': 'Japan', 'JD': 'Japan', 'JE': 'Japan', 'JF': 'Japan', 'JG': 'Japan',
    'JH': 'Japan', 'JJ': 'Japan', 'JK': 'Japan', 'JL': 'Japan', 'JM': 'Japan', 'JN': 'Japan',
    'KL': 'South Korea', 'KM': 'South Korea', 'KN': 'South Korea', 'KP': 'South Korea', 'KR': 'South Korea',
    'KS': 'South Korea', 'KT': 'South Korea', 'KU': 'South Korea', 'KV': 'South Korea', 'KW': 'South Korea',
    'KX': 'South Korea', 'KY': 'South Korea', 'KZ': 'South Korea',
    'L0': 'China', 'L1': 'China', 'L2': 'China', 'L3': 'China', 'L4': 'China', 'L5': 'China',
    'L6': 'China', 'L7': 'China', 'L8': 'China', 'L9': 'China',
    'LA': 'China', 'LB': 'China', 'LC': 'China', 'LD': 'China', 'LE': 'China', 'LF': 'China',
    'LG': 'China', 'LH': 'China', 'LJ': 'China', 'LK': 'China', 'LL': 'China', 'LM': 'China',
    'LN': 'China', 'LP': 'China', 'LR': 'China', 'LS': 'China', 'LT': 'China', 'LU': 'China',
    'LV': 'China', 'LW': 'China', 'LX': 'China', 'LY': 'China', 'LZ': 'China',
    'ML': 'Thailand', 'MM': 'Thailand', 'MN': 'Thailand', 'MP': 'Thailand', 'MR': 'Thailand',
    'MS': 'Thailand', 'MT': 'Thailand', 'MU': 'Thailand', 'MV': 'Thailand', 'MW': 'Thailand',
    'MX': 'Thailand', 'MY': 'Thailand', 'MZ': 'Thailand',
    'SA': 'UK', 'SB': 'UK', 'SC': 'UK', 'SD': 'UK', 'SE': 'UK', 'SF': 'UK', 'SG': 'UK',
    'SH': 'UK', 'SJ': 'UK', 'SK': 'UK', 'SL': 'UK', 'SM': 'UK', 'SN': 'UK', 'SP': 'UK',
    'SR': 'UK', 'SS': 'UK', 'ST': 'UK', 'SU': 'UK', 'SV': 'UK', 'SW': 'UK', 'SX': 'UK',
    'SY': 'UK', 'SZ': 'UK',
    'WA': 'Germany', 'WB': 'Germany', 'WC': 'Germany', 'WD': 'Germany', 'WE': 'Germany', 'WF': 'Germany',
    'WG': 'Germany', 'WH': 'Germany', 'WJ': 'Germany', 'WK': 'Germany', 'WL': 'Germany', 'WM': 'Germany',
    'WN': 'Germany', 'WP': 'Germany', 'WR': 'Germany', 'WS': 'Germany', 'WT': 'Germany', 'WU': 'Germany',
    'WV': 'Germany', 'WW': 'Germany', 'WX': 'Germany', 'WY': 'Germany', 'WZ': 'Germany',
    'W1': 'Germany', 'W2': 'Germany', 'W3': 'Germany', 'W4': 'Germany', 'W5': 'Germany',
    'W6': 'Germany', 'W7': 'Germany', 'W8': 'Germany', 'W9': 'Germany',
    'VF': 'France', 'VG': 'France', 'VH': 'France', 'VJ': 'France', 'VK': 'France', 'VL': 'France',
    'VM': 'France', 'VN': 'France', 'VP': 'France', 'VR': 'France', 'VS': 'France', 'VT': 'France',
    'VU': 'France', 'VV': 'France', 'VW': 'France', 'VX': 'France', 'VY': 'France', 'VZ': 'France',
    'V1': 'France', 'V2': 'France', 'V3': 'France', 'V4': 'France', 'V5': 'France',
    'ZA': 'Italy', 'ZB': 'Italy', 'ZC': 'Italy', 'ZD': 'Italy', 'ZE': 'Italy', 'ZF': 'Italy',
    'ZG': 'Italy', 'ZH': 'Italy', 'ZJ': 'Italy', 'ZK': 'Italy', 'ZL': 'Italy', 'ZM': 'Italy',
    'ZN': 'Italy', 'ZP': 'Italy', 'ZR': 'Italy', 'ZS': 'Italy', 'ZT': 'Italy', 'ZU': 'Italy',
    'ZV': 'Italy', 'ZW': 'Italy', 'ZX': 'Italy', 'ZY': 'Italy', 'ZZ': 'Italy',
  };
  
  const key = char1 + char2;
  return countries[key] || getRegion(char1);
};

const getManufacturer = (wmi1, wmi2, wmi3) => {
  const wmi = wmi1 + wmi2 + wmi3;
  
  const manufacturers = {
    '1G1': 'Chevrolet USA', '1G2': 'Pontiac USA', '1G3': 'Oldsmobile USA',
    '1G4': 'Buick USA', '1G6': 'Cadillac USA', '1G8': 'Saturn USA',
    '1GC': 'Chevrolet Truck USA', '1GT': 'GMC Truck USA', '1HG': 'Honda USA',
    '1J4': 'Jeep USA', '1J8': 'Jeep USA', '1N4': 'Nissan USA', '1N6': 'Nissan USA',
    '1FA': 'Ford USA', '1FB': 'Ford USA', '1FC': 'Ford USA', '1FD': 'Ford USA',
    '1FM': 'Ford USA', '1FT': 'Ford USA', '1FU': 'Freightliner USA', '1FV': 'Freightliner USA',
    '1G1': 'Chevrolet', '1GC': 'Chevrolet Truck', '1GN': 'Chevrolet SUV',
    '1GT': 'GMC Truck', '1GY': 'GMC SUV', '1H': 'Honda USA', '1J': 'Jeep',
    '1L': 'Lincoln USA', '1M': 'Mercury USA', '1N': 'Nissan USA',
    '1VW': 'Volkswagen USA', '1YV': 'Mazda USA', '2A': 'Canada',
    '2B': 'Canada', '2C': 'Canada', '2F': 'Ford Canada', '2G': 'General Motors Canada',
    '2H': 'Honda Canada', '2M': 'Mercury Canada', '2T': 'Toyota Canada',
    '3A': 'Mexico', '3F': 'Ford Mexico', '3G': 'General Motors Mexico',
    '3H': 'Honda Mexico', '3N': 'Nissan Mexico', '3VW': 'Volkswagen Mexico',
    '4F': 'Mazda USA', '4M': 'Mercury USA', '4S': 'Subaru-Isuzu Automotive',
    '4T': 'Toyota USA', '4US': 'BMW USA', '5F': 'Honda USA (Alabama)',
    '5L': 'Lincoln USA', '5N1': 'Nissan USA', '5T': 'Toyota USA',
    '5U': 'BMW USA', '5X': 'Hyundai USA', '5Y2': 'Kia USA',
    '6F': 'Ford Australia', '6G': 'General Motors-Holden (Australia)',
    '6H': 'Holden (Australia)', '6MM': 'Mitsubishi Australia',
    '6T1': 'Toyota Australia', '8AK': 'Suzuki Argentina',
    '8AP': 'Fiat Argentina', '8AW': 'Volkswagen Argentina',
    '93H': 'Honda Brazil', '93W': 'Fiat Brazil', '93Z': 'Toyota Brazil',
    '9BD': 'Fiat Brazil', '9BF': 'Ford Brazil', '9BG': 'General Motors Brazil',
    'JA': 'Isuzu Japan', 'JF': 'Fuji Heavy Industries (Subaru)',
    'JH': 'Honda Japan', 'JK': 'Kawasaki Japan', 'JL': 'Mitsubishi Japan',
    'JM': 'Mazda Japan', 'JN': 'Nissan Japan', 'JS': 'Suzuki Japan',
    'JT': 'Toyota Japan', 'JY': 'Yamaha Japan', 'KL': 'Daewoo Korea',
    'KMH': 'Hyundai Korea', 'KN': 'Kia Korea', 'KPT': 'SsangYong Korea',
    'L6T': 'Geely China', 'LBE': 'Beijing Hyundai China', 'LBV': 'BMW Brilliance China',
    'LC0': 'BYD China', 'LDC': 'Dongfeng Peugeot-Citroen China',
    'LE4': 'Beijing Benz China', 'LFM': 'FAW Toyota China', 'LFP': 'FAW China',
    'LGB': 'Dongfeng Nissan China', 'LGJ': 'Dongfeng Fengshen China',
    'LHG': 'Guangzhou Honda China', 'LJ1': 'JAC China', 'LKL': 'Suzuki China',
    'LLV': 'Lifan China', 'LMG': 'GAC Trumpchi China', 'LPA': 'Changan PSA China',
    'LRW': 'Tesla China', 'LS5': 'Changan Suzuki China', 'LSG': 'SAIC General Motors China',
    'LSJ': 'SAIC MG China', 'LSV': 'SAIC Volkswagen China', 'LTV': 'FAW Toyota China',
    'LVG': 'GAC Toyota China', 'LVH': 'Dongfeng Honda China', 'LVR': 'Changan Mazda China',
    'LVS': 'Changan Ford China', 'LVV': 'Chery China', 'LWV': 'GAC Fiat Chrysler China',
    'LYV': 'Volvo China', 'LZM': 'MAN China', 'LZW': 'SAIC-GM-Wuling China',
    'MA1': 'Mahindra India', 'MA3': 'Suzuki India', 'MA6': 'GM India',
    'MA7': 'Honda India', 'MAL': 'Hyundai India', 'MAT': 'Tata India',
    'MBH': 'Suzuki India', 'MBJ': 'Toyota India', 'MC1': 'Honda Thailand',
    'MC2': 'Isuzu Thailand', 'MCB': 'Honda Thailand', 'MLC': 'Suzuki Thailand',
    'MLH': 'Honda Thailand', 'MMB': 'Mitsubishi Thailand', 'MMC': 'Mitsubishi Thailand',
    'MML': 'MG Thailand', 'MMM': 'Chevrolet Thailand', 'MMT': 'Mitsubishi Thailand',
    'MM8': 'Mazda Thailand', 'MNB': 'Ford Thailand', 'MNT': 'Nissan Thailand',
    'MPA': 'Isuzu Thailand', 'MP1': 'Isuzu Thailand', 'MR0': 'Toyota Thailand',
    'MRH': 'Honda Thailand', 'MS0': 'Suzuki Myanmar', 'MS3': 'Suzuki Myanmar',
    'NLA': 'Honda Turkey', 'NLE': 'Mercedes-Benz Turkey', 'NLH': 'Hyundai Turkey',
    'NM0': 'Ford Turkey', 'NM4': 'Tofas Turkey', 'NMT': 'Toyota Turkey',
    'PE1': 'Ford Philippines', 'PE3': 'Mazda Philippines', 'PL1': 'Proton Malaysia',
    'PL8': 'Hyundai Malaysia', 'PM1': 'BMW Malaysia', 'PM2': 'Perodua Malaysia',
    'PM9': 'Bufori Malaysia', 'PMH': 'Honda Malaysia', 'PMK': 'Honda Malaysia',
    'PMN': 'Mini Malaysia', 'PMV': 'Honda Malaysia', 'PNA': 'NAZA Malaysia',
    'PNV': 'Volvo Malaysia', 'PN1': 'Toyota Malaysia', 'PN2': 'Perodua Malaysia',
    'PN8': 'Hyundai Malaysia', 'PP1': 'Mazda Malaysia', 'PP3': 'Hyundai Malaysia',
    'PP6': 'Toyota Malaysia', 'PP7': 'Chevrolet Malaysia', 'PP9': 'Naza Malaysia',
    'PPP': 'Subaru Malaysia', 'PR8': 'Ford Malaysia', 'SAB': 'Optare UK',
    'SAD': 'Jaguar UK', 'SAJ': 'Jaguar UK', 'SAL': 'Land Rover UK',
    'SAR': 'Rover UK', 'SAT': 'Triumph UK', 'SAX': 'Austin-Rover UK',
    'SB1': 'Toyota UK', 'SBM': 'McLaren UK', 'SCA': 'Rolls Royce UK',
    'SCB': 'Bentley UK', 'SCC': 'Lotus UK', 'SCE': 'DeLorean UK',
    'SCF': 'Aston Martin UK', 'SDB': 'Peugeot UK', 'SED': 'General Motors UK',
    'SEY': 'LDV UK', 'SFA': 'Ford UK', 'SHH': 'Honda UK', 'SHS': 'Honda UK',
    'SJN': 'Nissan UK', 'SKF': 'Vauxhall UK', 'SLP': 'JCB UK', 'SMT': 'Triumph UK',
    'SUF': 'Fiat Poland', 'SUL': 'FSC Poland', 'SUP': 'FSO-Daewoo Poland',
    'SUU': 'Solaris Poland', 'SWV': 'Volkswagen Poland', 'TCC': 'Smart Austria',
    'TMA': 'Hyundai Czech Republic', 'TMB': 'Skoda Czech Republic',
    'TMK': 'Karosa Czech Republic', 'TMP': 'Iveco Czech Republic',
    'TMT': 'Tatra Czech Republic', 'TM9': 'Skoda Czech Republic',
    'TNB': 'Skoda Czech Republic', 'TNE': 'Hyundai Czech Republic',
    'TN9': 'Karosa Czech Republic', 'TRA': 'Iveco Czech Republic',
    'TRU': 'Audi Hungary', 'TSE': 'Ikarus Hungary', 'TSM': 'Suzuki Hungary',
    'TW1': 'Toyota Czech Republic', 'TYA': 'Mitsubishi Netherlands',
    'TYB': 'Mitsubishi Netherlands', 'UU1': 'Dacia Romania', 'UU6': 'Daewoo Romania',
    'U5Y': 'Kia Slovakia', 'U6Y': 'Kia Slovakia', 'VAG': 'Magna Steyr Austria',
    'VAN': 'MAN Austria', 'VBK': 'KTM Austria', 'VF1': 'Renault France',
    'VF2': 'Renault France', 'VF3': 'Peugeot France', 'VF4': 'Talbot France',
    'VF5': 'Citroen France', 'VF6': 'Renault (Trucks/Bus) France',
    'VF7': 'Citroen France', 'VF8': 'Matra France', 'VF9': 'Bugatti France',
    'VG5': 'Renault Trucks France', 'VLU': 'Scania France', 'VN1': 'Opel France',
    'VNE': 'Irisbus France', 'VNK': 'Toyota France', 'VNV': 'Renault France',
    'VSA': 'Mercedes-Benz Spain', 'VSE': 'Suzuki Spain', 'VSK': 'Nissan Spain',
    'VSS': 'SEAT Spain', 'VSX': 'Opel Spain', 'VS6': 'Ford Spain',
    'VS7': 'Citroen Spain', 'VS9': 'Carrocerias Ayats Spain', 'VTH': 'Derbi Spain',
    'VTL': 'Yamaha Spain', 'VTT': 'Suzuki Spain', 'VV9': 'Tauro Spain',
    'WA1': 'Audi Germany', 'WAU': 'Audi Germany', 'WBA': 'BMW Germany',
    'WBS': 'BMW M Germany', 'WBW': 'BMW Germany', 'WBY': 'BMW Germany',
    'WDA': 'Daimler Germany', 'WDB': 'Mercedes-Benz Germany', 'WDC': 'Mercedes-Benz Germany',
    'WDD': 'Mercedes-Benz Germany', 'WDF': 'Mercedes-Benz Germany', 'WEB': 'Evobus Germany',
    'WF0': 'Ford Germany', 'WJM': 'Iveco Magirus Germany', 'WJR': 'Irmscher Germany',
    'WKK': 'Kassbohrer/Setra Germany', 'WMA': 'MAN Germany', 'WME': 'Smart Germany',
    'WMW': 'Mini Germany', 'WP0': 'Porsche Germany', 'WP1': 'Porsche Germany',
    'WUA': 'Quattro GmbH Germany', 'WVG': 'Volkswagen Germany', 'WVW': 'Volkswagen Germany',
    'WV1': 'Volkswagen Commercial Germany', 'WV2': 'Volkswagen Commercial Germany',
    'WV3': 'Volkswagen Trucks Germany', 'XLR': 'Ford Netherlands', 'XMC': 'Mitsubishi Netherlands',
    'XTA': 'Lada/AvtoVAZ Russia', 'XTC': 'KAMAZ Russia', 'XTH': 'GAZ Russia',
    'XTT': 'UAZ/Sollers Russia', 'XTY': 'LiAZ Russia', 'XUF': 'GM Russia',
    'XUU': 'AvtoTor Russia', 'XW8': 'Volkswagen Russia', 'XWB': 'UZ-Daewoo Russia',
    'XWE': 'Hyundai Russia', 'Y4K': 'Geely Belarus', 'Y6D': 'ZAZ Ukraine',
    'ZAA': 'Fiat Italy', 'ZAB': 'Fiat Italy', 'ZAC': 'Fiat Italy', 'ZAD': 'Fiat Italy',
    'ZAF': 'Fiat Italy', 'ZAM': 'Maserati Italy', 'ZAP': 'Piaggio/Vespa Italy',
    'ZAR': 'Alfa Romeo Italy', 'ZAS': 'Alfa Romeo Italy', 'ZAT': 'Iveco Italy',
    'ZCF': 'Iveco Italy', 'ZFA': 'Fiat Italy', 'ZFC': 'Fiat V.I. Italy',
    'ZFF': 'Ferrari Italy', 'ZGA': 'Iveco Bus Italy', 'ZGU': 'Moto Guzzi Italy',
    'ZHW': 'Lamborghini Italy', 'ZLA': 'Lancia Italy', '1B': 'USA',
    '1C': 'USA', '1D': 'USA', '1E': 'USA', '1F': 'USA', '1G': 'USA',
    '1H': 'USA', '1J': 'USA', '1L': 'USA', '1M': 'USA', '1N': 'USA',
    '1P': 'USA', '1R': 'USA', '1T': 'USA', '1V': 'USA', '1X': 'USA',
    '1Y': 'USA', '2G': 'Canada', '2H': 'Canada', '2J': 'Canada',
    '2M': 'Canada', '2T': 'Canada', '2W': 'Canada', '3D': 'Mexico',
    '3H': 'Mexico', '3N': 'Mexico', '3V': 'Mexico', '4A': 'USA',
    '4F': 'USA', '4M': 'USA', '4S': 'USA', '4T': 'USA', '4U': 'USA',
    '4V': 'USA', '4W': 'USA', '4X': 'USA', '5F': 'USA', '5L': 'USA',
    '5N': 'USA', '5T': 'USA', '5U': 'USA', '5X': 'USA', '5Y': 'USA',
    '6F': 'Australia', '6G': 'Australia', '6H': 'Australia',
    '6M': 'Australia', '6T': 'Australia', '8A': 'Argentina',
    '8B': 'Argentina', '8C': 'Argentina', '8E': 'Argentina',
    '8F': 'Argentina', '8G': 'Argentina', '8H': 'Argentina',
    '8J': 'Argentina', '8L': 'Argentina', '8N': 'Argentina',
    '8P': 'Argentina', '8R': 'Argentina', '8S': 'Argentina',
    '8T': 'Argentina', '8U': 'Argentina', '8V': 'Argentina',
    '8W': 'Argentina', '8X': 'Argentina', '8Y': 'Argentina',
    '8Z': 'Argentina', '9A': 'Brazil', '9B': 'Brazil', '9C': 'Brazil',
    '9D': 'Brazil', '9E': 'Brazil', '9F': 'Brazil', '9G': 'Brazil',
    '9H': 'Brazil', '9J': 'Brazil', '9K': 'Brazil', '9L': 'Brazil',
    '9M': 'Brazil', '9N': 'Brazil', '9P': 'Brazil', '9R': 'Brazil',
    '9S': 'Brazil', '9T': 'Brazil', '9U': 'Brazil', '9V': 'Brazil',
    '9W': 'Brazil', '9X': 'Brazil', '9Y': 'Brazil', '9Z': 'Brazil'
  };
  
  return manufacturers[wmi] || 'Unknown Manufacturer';
};

const getModelYear = (char) => {
  const years = {
    'A': 2010, 'B': 2011, 'C': 2012, 'D': 2013, 'E': 2014,
    'F': 2015, 'G': 2016, 'H': 2017, 'J': 2018, 'K': 2019,
    'L': 2020, 'M': 2021, 'N': 2022, 'P': 2023, 'R': 2024,
    'S': 2025, 'T': 2026, 'V': 2027, 'W': 2028, 'X': 2029,
    'Y': 2030,
    '1': 2001, '2': 2002, '3': 2003, '4': 2004, '5': 2005,
    '6': 2006, '7': 2007, '8': 2008, '9': 2009
  };
  return years[char] || null;
};

export const formatVIN = (vin) => {
  return vin.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17);
};

export const getVinDetails = (vin) => {
  const validation = validateVIN(vin);
  if (!validation.valid) return validation;
  
  return {
    ...validation,
    wmi: vin.slice(0, 3),
    vds: vin.slice(3, 9),
    vis: vin.slice(9, 17),
    checkDigit: vin[8],
    assemblyPlant: vin[10]
  };
};