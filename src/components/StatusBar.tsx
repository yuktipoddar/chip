import React from 'react';
import svgPaths from "../imports/svg-c2kqlsmhce";

function Action() {
  return (
    <div className="absolute contents left-[19.89px] translate-y-[-50%]" data-name="Action" style={{ top: "calc(50% + 1px)" }}>
      <p className="absolute font-bold leading-[18px] left-[46.89px] not-italic text-[15px] text-black text-center tracking-[-0.165px] translate-x-[-50%] w-[54px]" style={{ top: "calc(50% - 8px)" }}>
        9:41
      </p>
    </div>
  );
}

function Battery() {
  return (
    <div className="absolute contents right-[14.5px] translate-y-[-50%]" data-name="Battery" style={{ top: "calc(50% + 0.91px)" }}>
      <div className="absolute h-[11.5px] right-[14.5px] translate-y-[-50%] w-[24.5px]" data-name="Rectangle" style={{ top: "calc(50% + 0.91px)" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 12">
          <path d={svgPaths.p1b76c080} fill="var(--fill-0, black)" fillOpacity="0.36" id="Rectangle" />
        </svg>
      </div>
      <div className="absolute bg-black h-[7.667px] right-[19px] rounded-[1.6px] translate-y-[-50%] w-[18px]" data-name="Rectangle" style={{ top: "calc(50% + 0.91px)" }} />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute contents right-[14.5px] translate-y-[-50%]" data-name="Container" style={{ top: "calc(50% + 0.91px)" }}>
      <Battery />
      <div className="absolute h-[10.7px] right-[64.4px] translate-y-[-50%] w-[17.1px]" data-name="Combined Shape" style={{ top: "calc(50% + 0.95px)" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 11">
          <path d={svgPaths.p29961000} fill="var(--fill-0, black)" id="Combined Shape" />
        </svg>
      </div>
      <div className="absolute h-[11.057px] right-[44px] translate-y-[-50%] w-[15.4px]" data-name="Wi-Fi" style={{ top: "calc(50% + 0.929px)" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 12">
          <path clipRule="evenodd" d={svgPaths.p1211d370} fill="var(--fill-0, black)" fillRule="evenodd" id="Wi-Fi" />
        </svg>
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="absolute h-[44px] left-[-1px] right-px top-0" data-name="• iPhone X / Bars / Status / Default">
      <Action />
      <Container8 />
    </div>
  );
}