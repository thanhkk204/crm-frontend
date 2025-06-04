import type { IDefaultIcon } from '@/types/default';
import { cn } from '@/utils/cn';

export const DashboardIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 20 21" fill="none" {...props}>
      <path d="M7.18694 18.0088V15.4754C7.18693 14.831 7.71225 14.3074 8.36311 14.3031H10.7473C11.4012 14.3031 11.9314 14.8279 11.9314 15.4754V18.0166C11.9312 18.5637 12.3724 19.0109 12.9248 19.0237H14.5142C16.0987 19.0237 17.3832 17.7521 17.3832 16.1834V8.97669C17.3747 8.35959 17.082 7.78011 16.5885 7.40315L11.1526 3.06807C10.2002 2.31325 8.84653 2.31325 7.89424 3.06807L2.48222 7.41102C1.98676 7.78645 1.6936 8.3669 1.6875 8.98455V16.1834C1.6875 17.7521 2.97197 19.0237 4.55643 19.0237H6.14586C6.71205 19.0237 7.17104 18.5693 7.17104 18.0088" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const CustomersIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 17 16" fill="none" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M6.43082 10.4834C9.33973 10.4834 11.826 10.9242 11.826 12.685C11.826 14.4458 9.35629 14.8992 6.43082 14.8992C3.52111 14.8992 1.03564 14.4624 1.03564 12.7008C1.03564 10.9392 3.50456 10.4834 6.43082 10.4834Z" stroke="currentColor" strokeWidth="1.18281" strokeLinecap="round" strokeLinejoin="round" />
      <path fillRule="evenodd" clipRule="evenodd" d="M6.43118 7.97017C4.52134 7.97017 2.97266 6.42227 2.97266 4.51242C2.97266 2.60259 4.52134 1.05469 6.43118 1.05469C8.34025 1.05469 9.88894 2.60259 9.88894 4.51242C9.89604 6.41517 8.35839 7.96307 6.45563 7.97017H6.43118Z" stroke="currentColor" strokeWidth="1.18281" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.8652 7.0728C13.1277 6.89538 14.0999 5.81192 14.1023 4.50058C14.1023 3.20817 13.16 2.13576 11.9244 1.93311" stroke="currentColor" strokeWidth="1.18281" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5308 10.1094C14.7538 10.2915 15.6078 10.7205 15.6078 11.6037C15.6078 12.2116 15.2056 12.6059 14.5559 12.8527" stroke="currentColor" strokeWidth="1.18281" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
export const ActivitiesIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 19 18" fill="none" {...props}>
      <path d="M3.01123 13.1071V10.4729C3.01123 10.1236 3.15 9.78854 3.397 9.54153C3.64401 9.29453 3.97902 9.15576 4.32835 9.15576H14.8653C15.2146 9.15576 15.5497 9.29453 15.7966 9.54153C16.0436 9.78854 16.1824 10.1236 16.1824 10.4729V13.1071" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.59717 5.20508V13.1078" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.62109 2.57005V3.88717C7.62109 4.61458 8.21079 5.20428 8.93821 5.20428H10.2553C10.9827 5.20428 11.5724 4.61458 11.5724 3.88717V2.57005C11.5724 1.84263 10.9827 1.25293 10.2553 1.25293H8.93821C8.21079 1.25293 7.62109 1.84263 7.62109 2.57005Z" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.62109 14.4245V15.7417C7.62109 16.4691 8.21079 17.0588 8.93821 17.0588H10.2553C10.9827 17.0588 11.5724 16.4691 11.5724 15.7417V14.4245C11.5724 13.6971 10.9827 13.1074 10.2553 13.1074H8.93821C8.21079 13.1074 7.62109 13.6971 7.62109 14.4245Z" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1.03564 14.4245V15.7417C1.03564 16.4691 1.62534 17.0588 2.35276 17.0588H3.66988C4.3973 17.0588 4.987 16.4691 4.987 15.7417V14.4245C4.987 13.6971 4.3973 13.1074 3.66988 13.1074H2.35276C1.62534 13.1074 1.03564 13.6971 1.03564 14.4245Z" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.2065 14.4245V15.7417C14.2065 16.4691 14.7962 17.0588 15.5237 17.0588H16.8408C17.5682 17.0588 18.1579 16.4691 18.1579 15.7417V14.4245C18.1579 13.6971 17.5682 13.1074 16.8408 13.1074H15.5237C14.7962 13.1074 14.2065 13.6971 14.2065 14.4245Z" stroke="currentColor" strokeWidth="0.901186" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
export const HelphoneIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 17" fill="none" {...props}>
      <path d="M12.9179 2.81648C12.2248 2.11649 11.4005 1.56007 10.4922 1.17908C9.58384 0.798085 8.60924 0.600007 7.62422 0.596191H7.56698C5.56955 0.596191 3.65392 1.38967 2.24152 2.80207C0.829123 4.21447 0.0356445 6.1301 0.0356445 8.12753V12.1829C0.0356445 12.6438 0.218753 13.0859 0.544693 13.4118C0.870634 13.7377 1.3127 13.9209 1.77365 13.9209H2.93231C3.39326 13.9209 3.83532 13.7377 4.16127 13.4118C4.48721 13.0859 4.67031 12.6438 4.67031 12.1829V9.2862C4.67031 8.82528 4.48721 8.38321 4.16127 8.05724C3.83532 7.73134 3.39326 7.5482 2.93231 7.5482H1.22038C1.33211 6.34024 1.78583 5.18915 2.52839 4.22985C3.27095 3.27054 4.27155 2.54278 5.41295 2.13184C6.55431 1.72089 7.78922 1.64381 8.97283 1.90962C10.1565 2.17542 11.2398 2.77311 12.0959 3.63263C13.1423 4.68433 13.7859 6.07022 13.9143 7.5482H12.2017C11.7407 7.5482 11.2987 7.73134 10.9727 8.05724C10.6468 8.38321 10.4637 8.82528 10.4637 9.2862V12.1829C10.4637 12.6438 10.6468 13.0859 10.9727 13.4118C11.2987 13.7377 11.7407 13.9209 12.2017 13.9209H13.9397C13.9397 14.3818 13.7565 14.8239 13.4306 15.1498C13.1046 15.4757 12.6626 15.6589 12.2017 15.6589H8.14632C7.99268 15.6589 7.84529 15.7199 7.73669 15.8286C7.62801 15.9372 7.56698 16.0846 7.56698 16.2382C7.56698 16.3918 7.62801 16.5392 7.73669 16.6478C7.84529 16.7565 7.99268 16.8175 8.14632 16.8175H12.2017C12.9699 16.8175 13.7067 16.5123 14.2499 15.9691C14.7931 15.4259 15.0983 14.6891 15.0983 13.9209V8.12753C15.1021 7.14235 14.9115 6.16611 14.5373 5.25475C14.1631 4.34338 13.6128 3.51481 12.9179 2.81648ZM2.93231 8.70686C3.08596 8.70686 3.23332 8.76789 3.34196 8.87657C3.45061 8.98518 3.51165 9.13256 3.51165 9.2862V12.1829C3.51165 12.3365 3.45061 12.4839 3.34196 12.5925C3.23332 12.7012 3.08596 12.7622 2.93231 12.7622H1.77365C1.62 12.7622 1.47264 12.7012 1.36399 12.5925C1.25535 12.4839 1.19431 12.3365 1.19431 12.1829V8.70686H2.93231ZM12.2017 12.7622C12.048 12.7622 11.9006 12.7012 11.792 12.5925C11.6833 12.4839 11.6223 12.3365 11.6223 12.1829V9.2862C11.6223 9.13256 11.6833 8.98518 11.792 8.87657C11.9006 8.76789 12.048 8.70686 12.2017 8.70686H13.9397V12.7622H12.2017Z" fill="currentColor" />
    </svg>
  );
};
export const ReportIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 18 17" fill="none" {...props}>
      <path d="M5.1499 7.09375V12.3487" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.7251 4.5791V12.3485" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.2407 9.87012V12.3482" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
      <path fillRule="evenodd" clipRule="evenodd" d="M12.285 0.811035H5.10643C2.60414 0.811035 1.03564 2.58211 1.03564 5.08931V11.8529C1.03564 14.3601 2.59685 16.1312 5.10643 16.1312H12.285C14.7946 16.1312 16.3558 14.3601 16.3558 11.8529V5.08931C16.3558 2.58211 14.7946 0.811035 12.285 0.811035Z" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
export const SettingIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 18 19" fill="none" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M16.1329 5.40667L15.5967 4.47638C15.1432 3.6892 14.1381 3.41765 13.3498 3.86932C12.9746 4.09035 12.5269 4.15306 12.1054 4.04363C11.6838 3.93418 11.3232 3.66157 11.1029 3.28591C10.9612 3.04714 10.8851 2.77517 10.8821 2.49752C10.895 2.05238 10.727 1.62101 10.4166 1.3017C10.1062 0.982385 9.67974 0.802301 9.23444 0.80249H8.15435C7.7181 0.802482 7.29976 0.976329 6.99201 1.28558C6.68425 1.59481 6.5124 2.01394 6.5145 2.45022C6.50158 3.35099 5.76763 4.07439 4.86678 4.0743C4.58912 4.07142 4.31716 3.99526 4.07838 3.85355C3.29013 3.40188 2.28502 3.67343 1.83148 4.46061L1.25596 5.40667C0.802956 6.19286 1.07082 7.19735 1.85513 7.65358C2.36494 7.94789 2.679 8.49189 2.679 9.0806C2.679 9.66922 2.36494 10.2132 1.85513 10.5075C1.07182 10.9607 0.803662 11.9627 1.25596 12.7466L1.79994 13.6848C2.01245 14.0682 2.36899 14.3512 2.79068 14.471C3.21237 14.5909 3.66444 14.5377 4.04685 14.3233C4.42278 14.104 4.87076 14.0439 5.29121 14.1564C5.71166 14.2689 6.06975 14.5447 6.28587 14.9226C6.42759 15.1613 6.50374 15.4332 6.50662 15.7109C6.50662 16.6209 7.24437 17.3586 8.15435 17.3586H9.23444C10.1414 17.3587 10.8778 16.6257 10.8821 15.7188C10.8801 15.2811 11.053 14.8608 11.3625 14.5513C11.672 14.2419 12.0923 14.069 12.5299 14.0711C12.8069 14.0785 13.0777 14.1543 13.3183 14.2918C14.1045 14.7448 15.109 14.477 15.5652 13.6927L16.1329 12.7466C16.3526 12.3694 16.4129 11.9203 16.3004 11.4986C16.1879 11.0768 15.912 10.7174 15.5337 10.4997C15.1554 10.282 14.8794 9.92254 14.7669 9.50075C14.6544 9.07905 14.7148 8.62988 14.9345 8.25279C15.0773 8.00327 15.2842 7.79647 15.5337 7.65358C16.3132 7.19759 16.5805 6.19898 16.1329 5.41456V5.40667Z" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.6983 11.3512C9.95229 11.3512 10.9689 10.3346 10.9689 9.08062C10.9689 7.82662 9.95229 6.81006 8.6983 6.81006C7.4443 6.81006 6.42773 7.82662 6.42773 9.08062C6.42773 10.3346 7.4443 11.3512 8.6983 11.3512Z" stroke="currentColor" strokeWidth="1.35178" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const ArrowLeftSidebar = ({ size, className, ...props }: IDefaultIcon) => {
  return <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className={cn('absolute right-0 size-10 top-6 text-primary cursor-pointer z-10 translate-x-1/2 bg-white rounded-full select-none transition-all duration-200 -rotate-180', className)} height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" {...props}><path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm43.4 289.1c7.5 7.5 7.5 19.8 0 27.3-3.8 3.8-8.7 5.6-13.6 5.6s-9.9-1.9-13.7-5.7l-94-94.3c-6.9-7.6-6.7-19.3.6-26.6l95.4-95.7c7.5-7.5 19.7-7.6 27.3 0 7.5 7.5 7.6 19.7 0 27.3l-81.9 81 79.9 81.1z"></path></svg>;
};

export const GiftIcon = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 20 20" fill="none" {...props}>
      <g clipPath="url(#clip0_8_484)">
        <path d="M17.5364 17.4779V9.13232H2.46289V17.4779C2.46289 18.2669 3.10249 18.9065 3.89146 18.9065H16.1079C16.8969 18.9065 17.5364 18.2669 17.5364 17.4779Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 18.9062V9.12939" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.7684 6.84556V7.70386C18.7684 8.49284 18.1288 9.13244 17.3398 9.13244H2.66002C1.87104 9.13244 1.23145 8.49284 1.23145 7.70386V6.84556C1.23145 6.05659 1.87104 5.41699 2.66002 5.41699H17.3398C18.1288 5.41699 18.7684 6.05659 18.7684 6.84556Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.99992 5.41667C9.99992 4.16667 8.54159 1.25 6.35409 1.25C2.79537 1.25 4.09172 5.41667 5.79502 5.41667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 5.41667C10 4.16667 11.4583 1.25 13.6458 1.25C17.2046 1.25 15.9081 5.41667 14.2049 5.41667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <defs>
        <clipPath id="clip0_8_484">
          <rect width={size} height={size} fill="currentColor" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const IconGoogle = ({ size = 14, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 14 14" {...props}>
      <g clipPath="url(#a)">
        <path fill="#4285F4" d="M7 5.727v2.711h3.767a3.228 3.228 0 0 1-1.406 2.107l2.272 1.762c1.323-1.221 2.087-3.016 2.087-5.148 0-.496-.045-.973-.127-1.432H7Z" />
        <path fill="#34A853" d="m3.077 8.332-.512.393L.75 10.137C1.903 12.422 4.263 14 7 14c1.89 0 3.474-.624 4.633-1.693L9.36 10.544c-.624.42-1.42.675-2.361.675-1.82 0-3.366-1.228-3.92-2.883l-.003-.004Z" />
        <path fill="#FBBC05" d="M.75 3.863A6.914 6.914 0 0 0 0 7c0 1.133.274 2.196.75 3.137 0 .007 2.33-1.807 2.33-1.807A4.195 4.195 0 0 1 2.857 7c0-.465.083-.91.223-1.33L.75 3.863Z" />
        <path fill="#EA4335" d="M7 2.787c1.03 0 1.947.357 2.68 1.044l2.004-2.005C10.468.694 8.89 0 7 0A6.988 6.988 0 0 0 .75 3.863L3.08 5.67C3.634 4.015 5.18 2.787 7 2.787Z" />
      </g>
      <defs>
        <clipPath id="a">
          <path fill="#fff" d="M0 0h13.72v14H0z" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const IconMicrosoft = ({ size = 14, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" fill="none" {...props}>
      <path fill="#F35325" d="M1 1h6.5v6.5H1V1z" />
      <path fill="#81BC06" d="M8.5 1H15v6.5H8.5V1z" />
      <path fill="#05A6F0" d="M1 8.5h6.5V15H1V8.5z" />
      <path fill="#FFBA08" d="M8.5 8.5H15V15H8.5V8.5z" />
    </svg>
  );
};

export const IconSync = ({ size, ...props }: IDefaultIcon) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 126 23" width={size} height={size} {...props}>
      <path stroke="#000" strokeDasharray="4.71 4.71" strokeLinecap="round" strokeWidth="1.768" d="M125 11H1" />
      <g filter="url(#a)">
        <circle cx="63" cy="11" r="10.667" fill="#fff" style={{ mixBlendMode: 'normal' }} />
        <circle cx="63" cy="11" r="10.203" stroke="#000" strokeWidth=".928" />
      </g>
      <path fill="#000" d="M60.38 8.425a3.758 3.758 0 0 1 5.223-.022l-.955.935a.54.54 0 0 0-.12.597c.085.205.29.337.514.337h2.968a.55.55 0 0 0 .557-.547V6.811a.546.546 0 0 0-.343-.506.565.565 0 0 0-.608.119l-.964.947c-2.032-1.97-5.304-1.963-7.323.023a5.06 5.06 0 0 0-1.225 1.908.725.725 0 0 0 .453.929.746.746 0 0 0 .946-.444 3.6 3.6 0 0 1 .876-1.362Zm-2.944 3.85v2.915c0 .221.135.422.344.506a.565.565 0 0 0 .607-.118l.965-.948c2.031 1.97 5.303 1.963 7.323-.023a5.077 5.077 0 0 0 1.227-1.905.725.725 0 0 0-.453-.93.746.746 0 0 0-.946.445 3.598 3.598 0 0 1-.876 1.361 3.758 3.758 0 0 1-5.225.023l.953-.938a.54.54 0 0 0 .12-.597.556.556 0 0 0-.514-.337h-2.968a.55.55 0 0 0-.556.547Z" />
      <defs>
        <filter id="a" width="22.261" height="22.261" x="51.406" y=".333" colorInterpolation-filters="sRGB" filterUnits="userSpaceOnUse">
          <feOffset dx="-.93" dy=".928" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" />
          <feBlend in="SourceGraphic" result="shape" />
        </filter>
      </defs>
    </svg>
  );
};
