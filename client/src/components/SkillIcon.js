import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faChartLine,
  faCloud,
  faCode,
  faDatabase,
  faFileLines,
  faGlobe,
  faLaptopCode,
  faLayerGroup,
  faMagnifyingGlass,
  faMobileScreenButton,
  faServer,
  faTable,
  faWrench,
} from '@fortawesome/free-solid-svg-icons';
import {
  faAws,
  faCss3Alt,
  faFigma,
  faGitAlt,
  faGithub,
  faHtml5,
  faLinux,
  faNodeJs,
  faPhp,
  faPython,
  faReact,
  faSquareJs,
  faWordpress,
} from '@fortawesome/free-brands-svg-icons';

const ICON_MAP = {
  html5: faHtml5,
  css3: faCss3Alt,
  js: faSquareJs,
  react: faReact,
  nodejs: faNodeJs,
  php: faPhp,
  git: faGitAlt,
  github: faGithub,
  wordpress: faWordpress,
  linux: faLinux,
  aws: faAws,
  figma: faFigma,
  python: faPython,
  code: faCode,
  server: faServer,
  database: faDatabase,
  wrench: faWrench,
  globe: faGlobe,
  table: faTable,
  cloud: faCloud,
  mobile: faMobileScreenButton,
  layerGroup: faLayerGroup,
  laptopCode: faLaptopCode,
  bolt: faBolt,
  chartLine: faChartLine,
  search: faMagnifyingGlass,
  fileLines: faFileLines,
};

const SkillIcon = ({ iconKey, className = '', color, anim }) => {
  const icon = ICON_MAP[iconKey] || faCode;
  return (
    <FontAwesomeIcon
      icon={icon}
      className={className}
      style={color ? { color } : undefined}
      aria-hidden="true"
      {...(anim || {})}
    />
  );
};

export default SkillIcon;
