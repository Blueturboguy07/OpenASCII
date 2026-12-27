import { useEffect, useRef } from 'react';
import './publik-report.js';
import pkg from '../package.json';

const COLORS = {bg:'#080907',surface:'#1e201c',text:'#f5f5f1',muted:'#8e9aa8',line:'#4a4d47'};

/** "Report a Bug". The CSS shows one of the two places, for the width of the window. */
export default function BugButton({className}) {
  const slot=useRef(null);
  useEffect(()=>globalThis.PublikReport.mount({app:'OpenASCII',version:pkg.version,platform:'web',target:slot.current,colors:COLORS}),[]);
  return <span ref={slot} className={`bug-slot ${className}`}/>;
}
