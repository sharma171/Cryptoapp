import { defineComponent } from "vue";
import styleShop from "./ShopPage.module.css";
const StatusIcon = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M11.6308 2.59895C11.775 2.94757 12.0517 3.22468 12.4 3.36935L13.6217 3.87538C13.9703 4.0198 14.2473 4.2968 14.3917 4.64544C14.5361 4.99409 14.5361 5.38582 14.3917 5.73447L13.886 6.95526C13.7416 7.30406 13.7414 7.69619 13.8865 8.04482L14.3913 9.26526C14.4629 9.43794 14.4997 9.62303 14.4998 9.80996C14.4998 9.99689 14.463 10.182 14.3915 10.3547C14.3199 10.5274 14.2151 10.6843 14.0829 10.8165C13.9507 10.9486 13.7937 11.0535 13.621 11.1249L12.4002 11.6306C12.0516 11.7748 11.7745 12.0514 11.6299 12.3998L11.1239 13.6215C10.9795 13.9702 10.7025 14.2472 10.3538 14.3916C10.0052 14.536 9.61348 14.536 9.26485 14.3916L8.0441 13.8859C7.69546 13.7418 7.30388 13.7421 6.95545 13.8867L5.73383 14.392C5.38539 14.5361 4.99401 14.536 4.64566 14.3917C4.29731 14.2474 4.02048 13.9707 3.87597 13.6225L3.3698 12.4004C3.22566 12.0518 2.94898 11.7747 2.60059 11.63L1.37897 11.124C1.03048 10.9796 0.753579 10.7028 0.609118 10.3544C0.464656 10.0059 0.46446 9.61437 0.608573 9.26578L1.11422 8.04498C1.25828 7.69633 1.25798 7.30474 1.11341 6.9563L0.608481 5.73375C0.536892 5.56107 0.50003 5.37597 0.5 5.18904C0.49997 5.00211 0.536773 4.81701 0.608306 4.6443C0.679839 4.4716 0.7847 4.31469 0.916897 4.18253C1.04909 4.05037 1.20604 3.94555 1.37876 3.87407L2.59951 3.3684C2.94781 3.22438 3.22474 2.94804 3.36951 2.60004L3.87553 1.37837C4.01994 1.02972 4.29692 0.752724 4.64556 0.60831C4.99419 0.463897 5.38591 0.463897 5.73454 0.60831L6.95529 1.11398C7.30394 1.25804 7.69551 1.25774 8.04394 1.11316L9.26608 0.609094C9.61467 0.464762 10.0063 0.464791 10.3549 0.609177C10.7034 0.753562 10.9804 1.03048 11.1248 1.37903L11.631 2.60107Z"
            stroke="#7D7D7D"
        />
        <path
            d="M10.3 10.3L7.5 7.5L4.7 10.3"
            stroke="#59FF2A"
            strokeLinecap="round"
        />
        <path
            d="M10.3 7.5L7.5 4.7L4.7 7.5"
            stroke="#59FF2A"
            strokeLinecap="round"
        />
    </svg>
);

const InventoryIcon = () => (
    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.2854 6.10001C11.2854 6.84262 10.9357 7.55481 10.3134 8.07991C9.69104 8.60501 8.84696 8.90001 7.96683 8.90001C7.08671 8.90001 6.24263 8.60501 5.62029 8.07991C4.99794 7.55481 4.64832 6.84262 4.64832 6.10001" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M13.3427 0.948053C13.1967 0.783787 13.1237 0.701654 13.0312 0.642416C12.9492 0.58995 12.8564 0.550801 12.7575 0.526965C12.6458 0.500053 12.5242 0.500053 12.2808 0.500053H3.65265C3.4093 0.500053 3.28762 0.500053 3.17594 0.526965C3.07702 0.550801 2.98422 0.58995 2.90227 0.642416C2.80975 0.701654 2.73674 0.783787 2.59073 0.948053L1.29651 2.40405C1.04016 2.69244 0.911992 2.83663 0.914966 2.95733C0.917554 3.06236 0.975923 3.16086 1.07396 3.22563C1.18661 3.30005 1.40023 3.30005 1.82747 3.30005H14.106C14.5332 3.30005 14.7468 3.30005 14.8595 3.22563C14.9575 3.16086 15.0159 3.06236 15.0185 2.95733C15.0215 2.83663 14.8933 2.69244 14.637 2.40405L13.3427 0.948053ZM2.59073 0.948053L1.03102 2.70272C0.83402 2.92435 0.735517 3.03516 0.665571 3.1572C0.603504 3.26549 0.558235 3.38007 0.530884 3.49812C0.500061 3.63116 0.500061 3.76968 0.500061 4.04672L0.500061 12.2601C0.500061 13.0441 0.500061 13.4362 0.680909 13.7356C0.839988 13.9991 1.09382 14.2132 1.40603 14.3475C1.76097 14.5001 2.2256 14.5001 3.15488 14.5001L12.7786 14.5001C13.7079 14.5001 14.1725 14.5001 14.5274 14.3475C14.8396 14.2132 15.0935 13.9991 15.2525 13.7356C15.4334 13.4362 15.4334 13.0441 15.4334 12.2601V4.04672C15.4334 3.76968 15.4334 3.63116 15.4026 3.49813C15.3752 3.38007 15.33 3.26549 15.2679 3.1572C15.1979 3.03517 15.0994 2.92435 14.9024 2.70272L13.3427 0.948053" stroke="#828282" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);
const ChipIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.4 0.5V1.9M9.6 0.5V1.9M5.4 13.1V14.5M9.6 13.1V14.5M13.1 5.4H14.5M13.1 8.9H14.5M0.5 5.4H1.9M0.5 8.9H1.9M5.26 13.1H9.74C10.9161 13.1 11.5042 13.1 11.9534 12.8711C12.3485 12.6698 12.6698 12.3485 12.8711 11.9534C13.1 11.5042 13.1 10.9161 13.1 9.74V5.26C13.1 4.08389 13.1 3.49583 12.8711 3.04662C12.6698 2.65148 12.3485 2.33022 11.9534 2.12889C11.5042 1.9 10.9161 1.9 9.74 1.9H5.26C4.08389 1.9 3.49583 1.9 3.04662 2.12889C2.65148 2.33022 2.33022 2.65148 2.12889 3.04662C1.9 3.49583 1.9 4.08389 1.9 5.26V9.74C1.9 10.9161 1.9 11.5042 2.12889 11.9534C2.33022 12.3485 2.65148 12.6698 3.04662 12.8711C3.49583 13.1 4.08389 13.1 5.26 13.1Z" stroke="#AEAEAE" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M5.40002 6.52C5.40002 6.12796 5.40002 5.93195 5.47632 5.78221C5.54343 5.65049 5.65052 5.54341 5.78223 5.4763C5.93197 5.4 6.12799 5.4 6.52002 5.4H8.48002C8.87206 5.4 9.06808 5.4 9.21782 5.4763C9.34953 5.54341 9.45662 5.65049 9.52373 5.78221C9.60002 5.93195 9.60002 6.12796 9.60002 6.52V8.48C9.60002 8.87204 9.60002 9.06806 9.52373 9.21779C9.45662 9.34951 9.34953 9.45659 9.21782 9.52371C9.06808 9.6 8.87206 9.6 8.48002 9.6H6.52002C6.12799 9.6 5.93197 9.6 5.78223 9.52371C5.65052 9.45659 5.54343 9.34951 5.47632 9.21779C5.40002 9.06806 5.40002 8.87204 5.40002 8.48V6.52Z" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);

const BarsIcon = () => (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 12.1997V14.9997" stroke="#9946FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M6.13428 6.59977V14.9998" stroke="#9946FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M11.2666 1V15" stroke="#828282" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

);

const PhoneIcon = () => (
    <svg width="11" height="14" viewBox="0 0 11 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M0.0274944 11.6148C0.0555585 11.9725 0.11579 12.3013 0.266905 12.6102C0.501252 13.0891 0.875188 13.4785 1.33512 13.7226C1.6317 13.8799 1.94745 13.9427 2.29094 13.9719C2.62165 14 3.02763 14 3.51952 14H8.45702C8.77914 14 9.05704 14 9.28593 13.9805C9.52752 13.96 9.76781 13.9146 9.99903 13.7919C10.344 13.6089 10.6244 13.3168 10.8002 12.9576C10.918 12.7168 10.9616 12.4666 10.9813 12.215C10.9981 12.0013 11 11.7468 11 11.4545C11 8.51909 11 5.58364 11 2.64819C11 2.31273 11 2.02334 10.9813 1.78498C10.9616 1.5334 10.918 1.28317 10.8002 1.04238C10.6244 0.683165 10.344 0.391111 9.99903 0.20808C9.76781 0.085393 9.52752 0.0400101 9.28593 0.019455C9.05704 -1.96384e-05 8.77915 -1.03087e-05 8.45703 5.07221e-07H3.51954C3.02765 -6.74305e-06 2.62165 -1.2728e-05 2.29094 0.0281249C1.94745 0.05735 1.6317 0.120073 1.33512 0.27744C0.875188 0.521481 0.501252 0.910886 0.266905 1.38984C0.11579 1.69869 0.0555585 2.0275 0.0274944 2.3852C0.000474038 2.7296 0.000480253 3.15237 0.000487784 3.66462V10.3354C0.000481506 10.7624 -0.00587567 11.1895 0.0274944 11.6148ZM9.76321 12.1114C9.74965 12.2843 9.72662 12.3483 9.71123 12.3798C9.65264 12.4996 9.55916 12.5969 9.44418 12.6579C9.41396 12.6739 9.35241 12.6979 9.1864 12.712C9.01326 12.7268 8.78577 12.7273 8.43345 12.7273H3.54478C3.02133 12.7273 2.6655 12.7268 2.39046 12.7034C2.12255 12.6806 1.98555 12.6393 1.88997 12.5886C1.66001 12.4665 1.47304 12.2718 1.35586 12.0324C1.24637 11.8086 1.19223 11.6148 1.23292 11.2889C1.31089 10.6642 1.82376 10.1818 2.44482 10.1818H9.77783C9.77783 10.8214 9.81327 11.4733 9.76321 12.1114Z" fill="#828282" />
    </svg>

);

export default defineComponent({
    name: "TopHeader",
    setup() {
        return () => (
            <header class="w-full bg-[#050515]  flex h-[130px] select-none">
                <div class="-left-[20px]  -top-[0px] h-[53px] w-[368px] fixed">
                    <img
                        src="/topFixedbanner.svg"
                        class="h-[53px] w-[368px] object-cover opacity-70 rounded-md"
                        alt="Banner"
                    />
                    <div class="absolute"></div>
                </div>
                <div class="w-[370px] h-full  flex flex-col justify-end p-4 overflow-hidden">
                    <div class="relative z-10 flex items-end gap-3">
                        <div class="relative w-28 h-28  rounded-xl p-[2px] flex-shrink-0">
                            <img
                                src="/catProfile.png"
                                class="w-full h-full object-cover rounded-[10px]"
                                alt="Avatar"
                            />
                        </div>
                        <div class="flex mb-2">
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center gap-1.5">
                                    <h2 class="truncate ont-['Barlow_Condensed'] font-semibold text-[24px]  tracking-[0.08em] text-white">
                                        Stella Jenkins
                                    </h2>
                                </div>
                                <div class="flex  items-center gap-1.5">
                                    <p class="font-['Barlow_Condensed'] font-medium text-[14px] leading-[17px] tracking-[0.08em] text-white/48">
                                        @stella_real_xoxo
                                    </p>
                                    <div className="relative w-[51px] h-[10px]">
                                        <img src="/profileIcons.png" alt="" className="w-full h-full object-contain" />
                                    </div>

                                </div>
                            </div>
                            <button class="text-white/40 hover:text-white/80 transition-colors p-1 ml-[14px] min-[1201px]:ml-[28px]">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>

                <div class="flex-1 flex flex-col justify-between p-4 px-6">
                    <div class="flex items-center justify-between w-full">
                        <div class="flex items-center gap-3">
                            <div class="flex flex-row items-center gap-4 px-3 py-1.5  h-[41px] bg-[#953fff]/[0.06] rounded flex-none order-0 self-stretch grow-0">
                                <div class="w-5 h-5">
                                    <img src="./bitcoinIcon.png" alt="btcIcon" class="w-5 h-5 object-contain" />
                                </div>
                                <span className="font-['Barlow_Condensed'] font-normal text-[14px] leading-[17px] tracking-[0.08em] text-white flex-none">0.0021780 BTC</span>
                                <span class="text-white/30 text-[10px]">
                                    <svg width="5" height="3" viewBox="0 0 5 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0.5 0.5L2.5 2.5L4.5 0.5" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                </span>
                            </div>

                            <button class="flex flex-row justify-center items-center gap-[6px] px-3 py-[3px]  h-[41px] bg-[#9946FF] hover:bg-[#a866ff] active:scale-95 text-white rounded flex-none order-1 self-stretch grow-0 transition-all duration-200">
                                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4 0.5V7.5M0.5 4H7.5" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <span class="font-semibold text-[14px] leading-[17px]">

                                    Deposit
                                </span>
                            </button>
                        </div>

                        <div class="flex items-center gap-1   px-1 py-0 rounded-lg">
                            <div class="relative w-10 h-10 flex items-center justify-center">
                                <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <foreignObject x="-8" y="-8" width="41" height="41"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1_1133_clip_path);height:100%;width:100%"></div></foreignObject><circle data-figma-bg-blur-radius="8" cx="18.5" cy="18.5" r="17.5" stroke="white" stroke-width="2" />
                                    <path d="M37 18.5C37 22.4961 35.706 26.3849 33.3117 29.5843C30.9174 32.7838 27.5515 35.1219 23.7176 36.249C19.8837 37.376 15.7879 37.2314 12.043 35.8366C8.2982 34.4418 5.10565 31.872 2.94307 28.5116L4.63407 27.4233C6.56158 30.4185 9.40711 32.709 12.7449 33.9522C16.0827 35.1953 19.7333 35.3243 23.1505 34.3197C26.5676 33.3152 29.5677 31.2312 31.7017 28.3795C33.8358 25.5278 34.9891 22.0618 34.9891 18.5H37Z" fill="url(#paint0_linear_1_1133)" />
                                    <path d="M13.546 23.714C13.522 23.738 13.516 23.762 13.528 23.786C13.54 23.81 13.564 23.822 13.6 23.822H17.362C17.422 23.822 17.47 23.846 17.506 23.894C17.554 23.93 17.578 23.978 17.578 24.038V25.784C17.578 25.844 17.554 25.898 17.506 25.946C17.47 25.982 17.422 26 17.362 26H10.702C10.642 26 10.588 25.982 10.54 25.946C10.504 25.898 10.486 25.844 10.486 25.784V23.966C10.486 23.858 10.516 23.768 10.576 23.696C11.056 23.06 11.392 22.628 11.584 22.4C12.64 21.044 13.39 20.018 13.834 19.322C14.482 18.29 14.806 17.42 14.806 16.712C14.806 16.304 14.722 15.992 14.554 15.776C14.398 15.548 14.182 15.434 13.906 15.434C13.63 15.434 13.408 15.548 13.24 15.776C13.072 15.992 12.994 16.274 13.006 16.622V17.36C13.006 17.42 12.982 17.474 12.934 17.522C12.898 17.558 12.85 17.576 12.79 17.576H10.648C10.588 17.576 10.534 17.558 10.486 17.522C10.45 17.474 10.432 17.42 10.432 17.36V16.514C10.48 15.53 10.834 14.744 11.494 14.156C12.154 13.556 12.994 13.256 14.014 13.256C15.022 13.256 15.832 13.574 16.444 14.21C17.068 14.846 17.38 15.686 17.38 16.73C17.38 17.354 17.278 17.948 17.074 18.512C16.882 19.076 16.564 19.682 16.12 20.33C15.784 20.822 15.208 21.59 14.392 22.634L13.546 23.714ZM21.0066 26C20.9346 26 20.8806 25.976 20.8446 25.928C20.8086 25.88 20.8026 25.82 20.8266 25.748L23.7606 15.686C23.7846 15.614 23.7606 15.578 23.6886 15.578H21.7086C21.6486 15.578 21.6186 15.608 21.6186 15.668V16.298C21.6186 16.358 21.5946 16.412 21.5466 16.46C21.5106 16.496 21.4626 16.514 21.4026 16.514H19.7826C19.7226 16.514 19.6686 16.496 19.6206 16.46C19.5846 16.412 19.5666 16.358 19.5666 16.298L19.5846 13.616C19.5846 13.556 19.6026 13.508 19.6386 13.472C19.6866 13.424 19.7406 13.4 19.8006 13.4H26.2626C26.3226 13.4 26.3706 13.424 26.4066 13.472C26.4546 13.508 26.4786 13.556 26.4786 13.616V15.452C26.4786 15.5 26.4666 15.584 26.4426 15.704L23.4726 25.82C23.4366 25.94 23.3586 26 23.2386 26H21.0066Z" fill="url(#paint1_linear_1_1133)" />
                                    <defs>
                                        <clipPath id="bgblur_0_1_1133_clip_path" transform="translate(8 8)"><circle cx="18.5" cy="18.5" r="17.5" />
                                        </clipPath><linearGradient id="paint0_linear_1_1133" x1="18.5" y1="0" x2="18.5" y2="37" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#FE8C00" />
                                            <stop offset="1" stop-color="#F83600" />
                                        </linearGradient>
                                        <linearGradient id="paint1_linear_1_1133" x1="18.5" y1="8" x2="18.5" y2="30" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#FE8C00" />
                                            <stop offset="1" stop-color="#F83600" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div class="flex flex-col ml-[3px]">
                                <span class="font-semibold text-[18px] leading-[22px] tracking-[0.08em] text-white flex-none order-0 grow-0 -my-[2px]">Collection</span>
                                <span class="font-normal text-[14px] leading-[17px] tracking-[0.08em] text-[#B7B7B7]">Level</span>
                            </div>
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="self-start mt-[4px] ml-[5px]">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M4 0C1.79086 0 0 1.79086 0 4C0 6.20914 1.79086 8 4 8C6.20914 8 8 6.20914 8 4C8 1.79086 6.20914 0 4 0ZM4 2.18182C3.79917 2.18182 3.63636 2.34462 3.63636 2.54545C3.63636 2.74629 3.79917 2.90909 4 2.90909H4.00364C4.20447 2.90909 4.36727 2.74629 4.36727 2.54545C4.36727 2.34462 4.20447 2.18182 4.00364 2.18182H4ZM4.36364 4C4.36364 3.79917 4.20083 3.63636 4 3.63636C3.79917 3.63636 3.63636 3.79917 3.63636 4V5.45455C3.63636 5.65538 3.79917 5.81818 4 5.81818C4.20083 5.81818 4.36364 5.65538 4.36364 5.45455V4Z" fill="#7F7F87" />
                            </svg>


                        </div>

                        <div class="flex items-center gap-2">
                            <div class="flex flex-col items-start p-1 w-[58px] gap-[5px] bg-gradient-to-t from-[#FF8F8F]/[0.16] to-transparent border-l border-[#FF8F8F] rounded">
                                <span class="font-light text-[10px] leading-[12px] text-[#FF8F8F]">Rare</span>
                                <span class="font-semibold text-[14px] leading-[17px] text-white">14</span>
                            </div>
                            <div class="flex flex-col items-start p-1 w-[58px] gap-[5px] rounded bg-gradient-to-t from-[#0DFF72]/[0.16] to-transparent border-l border-[#00C72E]">
                                <span class="font-light text-[10px] leading-[12px] text-[#00C72E]">Common</span>
                                <span class="font-semibold text-[14px] leading-[17px] text-white">08</span>
                            </div>

                            <div class="flex flex-col items-start p-1 w-[58px] gap-[5px] rounded bg-gradient-to-t from-[#EEFE5F]/[0.16] to-transparent border-l border-[#EEFE5F]">
                                <span class="font-light text-[10px] leading-[12px] text-[#EEFE5F]">Mystical</span>
                                <span class="font-semibold text-[14px] leading-[17px] text-white">62</span>
                            </div>

                            <div class="flex flex-col items-start p-1 w-[58px] gap-[5px] rounded bg-gradient-to-tr from-[#C26DFF]/[0.16] to-transparent border-l border-[#C26DFF]">
                                <span class="font-light text-[10px] leading-[12px] text-[#C26DFF]">Legendary</span>
                                <span class="font-semibold text-[14px] leading-[17px] text-white">03</span>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <button class="relative rounded-lg  flex items-center justify-center transition-all">
                                <svg width="46" height="16" viewBox="0 0 46 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.0001 6.88686C14.0001 6.52916 14.0001 6.35031 13.9451 6.26614C13.8886 6.17952 13.8372 6.14329 13.7352 6.1183C13.6361 6.09402 13.4278 6.162 13.0112 6.29797C11.7928 6.69559 10.3951 6.42029 9.42513 5.47209C8.45514 4.52389 8.17351 3.15762 8.58025 1.96665C8.71933 1.5594 8.78887 1.35577 8.76403 1.25892C8.73846 1.15925 8.7014 1.10897 8.61279 1.0537C8.52668 1 8.34373 1 7.97782 1H4.03116C3.46768 0.999992 3.00262 0.999985 2.62379 1.03024C2.23032 1.06167 1.86863 1.12911 1.52889 1.29833C1.00204 1.56074 0.573695 1.97946 0.305249 2.49448C0.132146 2.82658 0.0631507 3.18015 0.0310031 3.56477C5.09102e-05 3.9351 5.82525e-05 4.3897 6.71813e-05 4.94052L3.30517e-05 9.30541C-0.000268441 9.84967 -0.000492324 10.2538 0.0954752 10.604C0.354383 11.5485 1.10912 12.2863 2.07537 12.5394C2.2906 12.5957 2.5258 12.6182 2.80007 12.627L2.80006 13.5707C2.80003 13.7317 2.8 13.8958 2.81249 14.0303C2.82445 14.1589 2.85609 14.4016 3.02945 14.6139C3.22893 14.8582 3.53143 15.0003 3.8512 15C4.12909 14.9997 4.34276 14.8722 4.45296 14.801C4.56818 14.7265 4.69924 14.624 4.82781 14.5234L6.517 13.2024C6.88001 12.9185 6.98779 12.8384 7.09977 12.7825C7.21211 12.7264 7.33168 12.6854 7.45525 12.6606C7.57844 12.6359 7.71381 12.6326 8.17869 12.6326H9.96899C10.5325 12.6326 10.9975 12.6326 11.3763 12.6024C11.7698 12.571 12.1315 12.5035 12.4712 12.3343C12.9981 12.0719 13.4264 11.6532 13.6949 11.1382C13.868 10.8061 13.937 10.4525 13.9691 10.0679C14.0001 9.69754 14.0001 9.24294 14.0001 8.69213V6.88686Z" fill="#AEAEAE" />
                                    <path d="M13.385 1.60126C14.2051 2.40293 14.2051 3.7027 13.385 4.50438C12.5649 5.30605 11.2352 5.30605 10.4151 4.50438C9.59502 3.7027 9.59502 2.40293 10.4151 1.60126C11.2352 0.799581 12.5649 0.799581 13.385 1.60126Z" fill="#9946FF" />
                                    <path d="M35.2295 14.7487C35.8347 15.2163 36.6296 15.5001 37.5002 15.5001C38.3708 15.5001 39.1657 15.2163 39.7709 14.7487" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M42.6493 5.00076C42.6493 3.80708 42.1068 2.6623 41.1411 1.81824C40.1754 0.974186 38.8657 0.5 37.5 0.5C36.1343 0.5 34.8246 0.974186 33.8589 1.81824C32.8932 2.6623 32.3507 3.80708 32.3507 5.00076C32.3507 7.31879 31.6817 8.90588 30.9343 9.95565C30.3039 10.8411 29.9887 11.2839 30.0003 11.4074C30.0131 11.5442 30.0463 11.5963 30.1723 11.6781C30.2862 11.7519 30.7995 11.7519 31.8262 11.7519H43.1738C44.2005 11.7519 44.7138 11.7519 44.8277 11.6781C44.9537 11.5963 44.9869 11.5442 44.9997 11.4074C45.0112 11.2839 44.6961 10.8411 44.0657 9.95565C43.3183 8.90589 42.6493 7.31879 42.6493 5.00076Z" stroke="#AEAEAE" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>

                            </button>
                            <button class="relative w-11 h-11 rounded-lg p-[1px] transition-transform duration-200">
                                <div class="w-full h-full bg-[#050515] flex items-center justify-center">
                                    <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="41" height="41" rx="4" fill="white" fill-opacity="0.06" />
                                        <path d="M17.2145 23.9737H23.7468C24.3198 23.9737 24.6064 23.9737 24.8399 23.8653C25.0457 23.7697 25.222 23.6158 25.3486 23.4208C25.4922 23.1996 25.5435 22.9045 25.646 22.3142L26.4608 17.622C26.4963 17.4174 26.5141 17.3151 26.4866 17.2352C26.4625 17.1651 26.4156 17.1062 26.354 17.0689C26.2839 17.0263 26.1846 17.0263 25.986 17.0263H16.3097" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.5 14.5H15.2941C15.4405 14.5 15.5137 14.5 15.5729 14.528C15.625 14.5527 15.6694 14.5924 15.7008 14.6425C15.7365 14.6994 15.7479 14.7751 15.7707 14.9265L17.4517 26.0735C17.4746 26.2249 17.486 26.3006 17.5216 26.3575C17.5531 26.4076 17.5974 26.4473 17.6496 26.472C17.7088 26.5 17.782 26.5 17.9284 26.5H24.7546" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                </div>
                                <span class="absolute -top-1.5 -right-1.5 text-[9px] font-semibold px-1.5 py-0.5 bg-[#9946FF] shadow-[0_4px_4px_rgba(0,0,0,0.25)] rounded">
                                    32
                                </span>
                            </button>
                        </div>
                    </div>

                    <div class="flex items-center justify-between w-full gap-4 mt-2">
                        <div class="gap-3 flex items-center">
                            <button class="group/searchbtn relative rounded-lg flex items-center cursor-pointer justify-center transition-all duration-300 hover:scale-105 active:scale-95">
                                <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-all duration-300 group-hover/searchbtn:drop-shadow-[0_0_8px_rgba(153,70,255,0.4)]">
                                    <rect width="41" height="41" rx="4" fill="white" fill-opacity="0.06" className="transition-all duration-300 group-hover/searchbtn:fill-opacity-10" />
                                    <path d="M23.1667 19.8333C23.1667 17.9924 21.6743 16.5 19.8333 16.5" stroke="#9946FF" stroke-linecap="round" stroke-linejoin="round" className="transition-all duration-300 group-hover/searchbtn:stroke-[#b46eff]" />
                                    <path d="M26.5 26.5L23.6 23.6M25.1667 19.8333C25.1667 22.7789 22.7789 25.1667 19.8333 25.1667C16.8878 25.1667 14.5 22.7789 14.5 19.8333C14.5 16.8878 16.8878 14.5 19.8333 14.5C22.7789 14.5 25.1667 16.8878 25.1667 19.8333Z" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>

                            <input
                                type="text"
                                placeholder="Search shop item..."
                                class="flex flex-row items-center p-3 gap-[10px] w-[190px] h-[41px] bg-white/[0.06] hover:bg-white/[0.09] focus:bg-white/[0.1] text-white text-sm placeholder-white/20 rounded flex-none order-1 grow outline-none border border-transparent hover:border-white/5 focus:border-[#9946FF]/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] focus:shadow-[0_0_12px_rgba(153,70,255,0.25)] transition-all duration-300"
                            />
                        </div>

                        <div className="group relative w-full max-w-[1500px] h-[41px] rounded py-2 px-2 border border-[#262642] hover:border-[#3e3e68] overflow-hidden bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-500">

                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,70,255,0.12),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative z-10 flex h-full items-center justify-between px-2">

                                <div className="flex items-center h-full">

                                    <div className="flex items-center gap-1 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group/status">
                                        <div className="transition-transform duration-500 group-hover/status:translate-y-[-2px] group-hover/status:scale-110">
                                            <StatusIcon />
                                        </div>

                                        <span className="font-normal text-[14px] leading-[17px] tracking-[0.08em] text-white group-hover/status:text-emerald-400 group-hover/status:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)] transition-all duration-300">
                                            1.7%
                                        </span>
                                    </div>

                                    <div className="mx-4 h-6 w-px bg-white/10" />

                                    <div className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group/inv">
                                        <div className="transition-transform duration-500 group-hover/inv:scale-110 group-hover/inv:rotate-6">
                                            <InventoryIcon />
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className="font-normal text-[14px] leading-[17px] tracking-[0.08em] text-white group-hover/inv:text-[#b46eff] group-hover/inv:drop-shadow-[0_0_8px_rgba(153,102,255,0.5)] transition-all duration-300">
                                                Inventory
                                                <span className="font-normal text-[14px] leading-[17px] tracking-[0.08em] text-[#6D6D7D] group-hover/inv:text-white transition-colors duration-300">
                                                    {" "}- 156
                                                </span>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mx-4 h-6 w-px bg-white/10" />

                                    <div className="cursor-pointer transition-all duration-500 hover:scale-115 hover:rotate-90 hover:drop-shadow-[0_0_8px_rgba(153,102,255,0.6)]">
                                        <ChipIcon />
                                        
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="cursor-pointer transition-all duration-300 hover:scale-115 hover:translate-y-[-2px] hover:drop-shadow-[0_0_8px_rgba(153,102,255,0.6)]">
                                        <BarsIcon />
                                    </div>
                                    <div className="cursor-pointer transition-all duration-300 hover:scale-115 hover:translate-y-[-2px] hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
                                        <PhoneIcon />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        );
    },
});