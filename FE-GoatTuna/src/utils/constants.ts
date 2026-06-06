import vnFlag from '../assets/flags/vn.png';
import usFlag from '../assets/flags/us.png';
import gbFlag from '../assets/flags/gb.png';
import jpFlag from '../assets/flags/jp.png';
import frFlag from '../assets/flags/fr.png';
import deFlag from '../assets/flags/de.png';
import cnFlag from '../assets/flags/cn.png';
import krFlag from '../assets/flags/kr.png';
import inFlag from '../assets/flags/in.png';
import thFlag from '../assets/flags/th.png';
import sgFlag from '../assets/flags/sg.png';
import myFlag from '../assets/flags/my.png';
import caFlag from '../assets/flags/ca.png';
import auFlag from '../assets/flags/au.png';

export interface CountryOption {
  name: string;
  dial: string;
  flag: string;
  code: string;
}

export const countryOptions: CountryOption[] = [
  { name: 'Vietnam', dial: '+84', flag: vnFlag, code: 'VN' },
  { name: 'United States', dial: '+1', flag: usFlag, code: 'US' },
  { name: 'United Kingdom', dial: '+44', flag: gbFlag, code: 'GB' },
  { name: 'Japan', dial: '+81', flag: jpFlag, code: 'JP' },
  { name: 'France', dial: '+33', flag: frFlag, code: 'FR' },
  { name: 'Germany', dial: '+49', flag: deFlag, code: 'DE' },
  { name: 'China', dial: '+86', flag: cnFlag, code: 'CN' },
  { name: 'South Korea', dial: '+82', flag: krFlag, code: 'KR' },
  { name: 'India', dial: '+91', flag: inFlag, code: 'IN' },
  { name: 'Thailand', dial: '+66', flag: thFlag, code: 'TH' },
  { name: 'Singapore', dial: '+65', flag: sgFlag, code: 'SG' },
  { name: 'Malaysia', dial: '+60', flag: myFlag, code: 'MY' },
  { name: 'Canada', dial: '+1', flag: caFlag, code: 'CA' },
  { name: 'Australia', dial: '+61', flag: auFlag, code: 'AU' },
];


