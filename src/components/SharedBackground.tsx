import React from 'react';
import svgPaths from "../imports/svg-c2kqlsmhce";
import imgNoiseTexture from "figma:asset/598fe7fcf07400bacbe5020a845208e39047abd0.png";

interface SharedBackgroundProps {
  variant?: 'home' | 'groups' | 'activity' | 'wallet';
}

export function SharedBackground({ variant = 'home' }: SharedBackgroundProps) {
  // Color schemes for different screens
  const colorSchemes = {
    home: {
      gradient1: { from: "#FF6B6B", to: "#FF8E8E", opacity: "0.4" },
      gradient2: { from: "#4ECDC4", to: "#45B7B8", opacity: "0.4" },
    },
    groups: {
      gradient1: { from: "#A8E6CF", to: "#7FCDCD", opacity: "0.4" },
      gradient2: { from: "#FFD93D", to: "#6BCF7F", opacity: "0.4" },
    },
    activity: {
      gradient1: { from: "#FF5BCE", to: "#FF5B5E", opacity: "0.4" },
      gradient2: { from: "#A0B1FF", to: "#2C3EC4", opacity: "0.4" },
    },
    wallet: {
      gradient1: { from: "#C7CEEA", to: "#A8B2E5", opacity: "0.4" },
      gradient2: { from: "#FFB4E6", to: "#FFA6D9", opacity: "0.4" },
    }
  };

  const colors = colorSchemes[variant];

  return (
    <div className="fixed inset-0 z-0">
      <div className="relative shadow-[0px_11.289px_14.111px_-4.233px_rgba(0,0,0,0.25)] size-full bg-[#fcfdfc]" data-name="V7">
        <div className="absolute bottom-[-596.77px] flex h-[937.18px] items-center justify-center left-[-120.79px] right-[-372.54px]">
          <div className="flex-none h-[944.975px] rotate-[180.161deg] skew-x-[8.36deg] w-[738.085px]">
            <div className="relative size-full" data-name="Element">
              <div className="absolute inset-[-18.56%_-23.76%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1096 1304">
                  <g filter={`url(#filter0_f_14_453_${variant})`} id="Element">
                    <ellipse cx="548.194" cy="652.081" fill={`url(#paint0_linear_14_453_${variant})`} rx="371.194" ry="475.081" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1302.94" id={`filter0_f_14_453_${variant}`} width="1095.17" x="0.611115" y="0.611115">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feGaussianBlur result="effect1_foregroundBlur_14_453" stdDeviation="88.1944" />
                    </filter>
                    <linearGradient gradientUnits="userSpaceOnUse" id={`paint0_linear_14_453_${variant}`} x1="716.299" x2="793.582" y1="900.309" y2="179.933">
                      <stop stopColor={colors.gradient1.from} />
                      <stop offset="1" stopColor={colors.gradient1.to} stopOpacity={colors.gradient1.opacity} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[-157.54px] flex h-[761.539px] items-center justify-center left-[-192px] right-[-17.91px]">
          <div className="flex-none h-[684.933px] rotate-[188.55deg] skew-x-[13.398deg] w-[534.421px]">
            <div className="relative size-full" data-name="Element">
              <div className="absolute inset-[-25.52%_-32.69%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 893 1045">
                  <g filter={`url(#filter0_f_14_449_${variant})`} id="Element">
                    <ellipse cx="446.786" cy="522.531" fill={`url(#paint0_linear_14_449_${variant})`} rx="269.786" ry="345.531" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1043.84" id={`filter0_f_14_449_${variant}`} width="892.35" x="0.611115" y="0.611115">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feGaussianBlur result="effect1_foregroundBlur_14_449" stdDeviation="88.1944" />
                    </filter>
                    <linearGradient gradientUnits="userSpaceOnUse" id={`paint0_linear_14_449_${variant}`} x1="568.965" x2="625.212" y1="703.069" y2="179.141">
                      <stop stopColor={colors.gradient2.from} />
                      <stop offset="1" stopColor={colors.gradient2.to} stopOpacity={colors.gradient2.opacity} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[-193.41px] flex h-[912.411px] items-center justify-center left-[-338px] right-[-65.95px]">
          <div className="flex-none h-[790.386px] rotate-[330.633deg] w-[455.937px]">
            <div className="relative size-full" data-name="Element">
              <div className="absolute inset-[-22.32%_-38.69%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 810 1144">
                  <g filter={`url(#filter0_f_14_451_${variant})`} id="Element">
                    <path d={svgPaths.p21a3f440} fill={`url(#paint0_linear_14_451_${variant})`} />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143.16" id={`filter0_f_14_451_${variant}`} width="808.715" x="0.611119" y="0.611115">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feGaussianBlur result="effect1_foregroundBlur_14_451" stdDeviation="88.1944" />
                    </filter>
                    <linearGradient gradientUnits="userSpaceOnUse" id={`paint0_linear_14_451_${variant}`} x1="500.724" x2="582.283" y1="778.68" y2="183.723">
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[-0.44px] left-0 right-[-0.06px] top-[42px]" data-name="Noise & Texture">
          <div aria-hidden="true" className="absolute bg-repeat bg-size-[613.354px_613.354px] bg-top-left inset-0 opacity-[0.08] pointer-events-none" style={{ backgroundImage: `url('${imgNoiseTexture}')` }} />
        </div>
      </div>
    </div>
  );
}