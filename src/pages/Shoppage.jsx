import { defineComponent, ref, computed, onBeforeUnmount, Transition } from "vue";
import Sidebar from "../components/sidebar";
import TopHeader from "../components/TopHeader";


const COLOR_VARIANTS = [
    { id: 0, hex: '#FFC83D', image: '/1/Artboard 1.png', bgName: 'Void Black', bgGlow: 'rgba(255,200,61,0.15)' },
    { id: 1, hex: '#DF3A76', image: '/2/Artboard 1 copy 2.png', bgName: 'Ripple Blue', bgGlow: 'rgba(231,76,137,0.15)' },
    { id: 2, hex: '#6736a7', image: '/3/Artboard 1 copy 5.png', bgName: 'Deep Sea', bgGlow: 'rgba(44,58,71,0.15)' },
    { id: 3, hex: '#c30707ff', image: '/2/Artboard 1 copy 2.png', bgName: 'Crimson', bgGlow: 'rgba(76, 213, 231, 0.15)' }
];


const ProductCard = defineComponent({
    props: {
        title: String,
        category: String,
        originalPrice: String,
        price: String,
        rarity: String,
        badge: String,
        badgeType: String,
        activeColorIndex: Number,
        selectedVersion: String,
        isSelected: Boolean
    },
    emits: ['select', 'updateColor'],
    setup(props, { emit }) {

        const isHovered = ref(false);
        let hoverTimer = null;

        const handleMouseEnter = () => {
            isHovered.value = true;

            hoverTimer = setTimeout(() => {
                emit('select');
            }, 800);
        };

        const handleMouseLeave = () => {
            isHovered.value = false;
            if (hoverTimer) clearTimeout(hoverTimer);
        };

        const activeVariant = computed(() =>
            COLOR_VARIANTS.find(v => v.id === props.activeColorIndex) || COLOR_VARIANTS[1]
        );

        onBeforeUnmount(() => {
            if (hoverTimer) clearTimeout(hoverTimer);
        });

        return () => (
            <div
                class="group relative  max-h-[155px] rounded-[4px] overflow-visible cursor-pointer transition-all duration-300 w-full h-[155px] shadow-xl"
                onMouseenter={handleMouseEnter}
                onMouseleave={handleMouseLeave}
                onClick={() => emit('select')}
            >

                <svg class="absolute inset-0 w-full h-full pointer-events-none z-20 rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-100">
                    <rect
                        x="0.5" y="0.5" width="calc(100% - 1px)" height="calc(100% - 1px)" rx="3.5" ry="3.5"
                        fill="none" stroke-width="1"
                        class="stroke-white/20 group-hover:animate-[drawBorder_800ms_linear_forwards] [stroke-dasharray:2000] [stroke-dashoffset:2000]"
                    />
                </svg>

                <div
                    style={{
                        background: `linear-gradient(
            100deg,
            rgba(255,255,255,0) 32%,
            ${activeVariant.value.bgGlow} 100%
        )`
                    }}
                    class="relative overflow-visible z-10 p-[0px] flex flex-row rounded-[4px]">

                    <div class="relative h-[155px] w-[155px] min-w-[155px] overflow-hidden rounded-l-[4px] rounded-r-[4px] bg-[#8FC9F9]">
                        <img src={activeVariant.value.image} alt={props.title} class="rounded-l-[4px] w-full min-w-[155px] h-[155px] object-cover transition-all duration-500 " />


                        <div class="absolute top-0 -right-[1px] rounded-full  flex items-center justify-end ">
                            <svg width="26" height="17" viewBox="0 0 26 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <foreignObject x="-4" y="-4" width="34" height="25"><div xmlns="http://www.w3.org/1999/xhtml" class="backdrop-blur-[2px] h-full w-full [clip-path:url(#bgblur_0_1_10_clip_path)]"></div></foreignObject><g data-figma-bg-blur-radius="4">
                                    <path d="M0 0H22C24.2091 0 26 1.79086 26 4V17H4C1.79086 17 0 15.2091 0 13V0Z" fill="white" fill-opacity="0.12" />
                                    <path d="M0 0H22C24.2091 0 26 1.79086 26 4V17H4C1.79086 17 0 15.2091 0 13V0Z" fill="black" fill-opacity="0.32" />
                                    <path d="M12.8205 8.5C12.8205 10.4298 11.2906 12 9.41026 12C7.52995 12 6 10.4298 6 8.5C6 6.57021 7.52995 5 9.41026 5C11.2906 5 12.8205 6.57021 12.8205 8.5ZM13 5C12.799 5 12.5908 5.02211 12.3897 5.05895C13.3159 5.89895 13.8974 7.12947 13.8974 8.5C13.8974 9.87053 13.3159 11.1011 12.3897 11.9411C12.5908 11.9779 12.799 12 13 12C14.881 12 16.4103 10.4305 16.4103 8.5C16.4103 6.56947 14.881 5 13 5ZM16.9487 5.19895C16.7046 5.19895 16.4605 5.22842 16.2236 5.30211C17.0062 6.12737 17.4872 7.26211 17.4872 8.5C17.4872 9.73789 17.0062 10.8726 16.2236 11.6979C16.4605 11.7716 16.7046 11.8011 16.9487 11.8011C18.6287 11.8011 20 10.32 20 8.5C20 6.68 18.6287 5.19895 16.9487 5.19895Z" fill="white" />
                                </g>
                                <defs>
                                    <clipPath id="bgblur_0_1_10_clip_path" transform="translate(4 4)"><path d="M0 0H22C24.2091 0 26 1.79086 26 4V17H4C1.79086 17 0 15.2091 0 13V0Z" />
                                    </clipPath></defs>
                            </svg>

                        </div>
                    </div>
                    {props.badge && (
                        <div class={`absolute flex flex-row items-center px-[6px] py-[2px] gap-[6px] h-[16px] -left-[6px] -top-[6px]  shadow-[0px_4px_4px_rgba(0,0,0,0.25)] rounded-[4px] ${props.badgeType === 'new' ? 'bg-[#72D5FF]' : props.badgeType === 'exclusive' ? 'bg-[#D82528]' : 'bg-[#D88A25] backdrop-blur-md'}`}>
                            <span class={` font-['Barlow_Condensed'] font-bold text-[10px] leading-[12px] tracking-[0.08em] ${props.badgeType === 'new' ? 'text-[#101020]' : props.badgeType === 'exclusive' ? 'text-whitw' : 'text-white'}`}>
                                {props.badge}
                            </span>
                        </div>
                    )}

                    <div class="p-4 bg-[#1a161e80] rounded-b-[4px] w-full">
                        <div class="flex justify-between items-start mb-3">
                            <div>
                                <h3 class="font-semibold text-[14px] leading-[17px] text-box-trim[both] text-box-edge[cap] tracking-[0.08em] text-white">{props.title}</h3>
                                <div class="flex gap-2 items-center mt-1.5">

                                    <span class="bg-[#DF3A76] text-white text-[9px] px-1.5 py-0.5 leading-[12px] tracking-[0.08em] rounded font-bold capitalise">Avatar</span>
                                    <span class="text-[#63B3ED] text-[10px] flex items-center gap-1 font-medium font-normal text-[10px] leading-[12px] tracking-[0.08em]">
                                        <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.78715 3.20154C6.71988 3.13682 6.62549 3.1074 6.53314 3.12244C6.4406 3.13742 6.36069 3.19494 6.31777 3.27748C6.17014 3.56145 5.98263 3.82241 5.76202 4.05309C5.78401 3.88645 5.79508 3.71881 5.79508 3.55072C5.79508 3.2282 5.75143 2.89631 5.66528 2.56414C5.38206 1.4731 4.63939 0.550424 3.62776 0.0327074C3.53968 -0.0123513 3.43474 -0.0107692 3.34808 0.0369262C3.26143 0.0846412 3.20468 0.172122 3.19691 0.269974C3.11804 1.26146 2.60226 2.16349 1.78101 2.74537C1.77015 2.75312 1.75936 2.76098 1.74857 2.76879C1.72622 2.78498 1.70515 2.80029 1.68546 2.81314C1.68239 2.81518 1.67933 2.81725 1.67633 2.81938C1.15983 3.18553 0.733658 3.67362 0.443829 4.23102C0.149324 4.79799 0 5.40641 0 6.03933C0 6.36175 0.043653 6.69364 0.129756 7.02587C0.584138 8.77699 2.17569 10 4.00012 10C6.20567 10 8 8.22324 8 6.03933C8 4.96237 7.56927 3.95455 6.78715 3.20154Z" fill="#80C8FB" />
                                        </svg>
                                        Hell Squad
                                    </span>
                                </div>
                            </div>
                            <div class="text-left flex flex-col items-start">
                                <div class="font-['Barlow_Condensed'] font-medium text-[10px] leading-[12px] tracking-[0.08em] line-through text-white/48 ">{props.originalPrice}</div>
                                <div class="font-['Barlow_Condensed'] font-medium text-[14px] leading-[17px] tracking-[0.08em] text-[#4CDE8E]">{props.price}</div>
                            </div>
                        </div>

                        <div class="flex justify-between items-center mb-4">
                            <div class="flex gap-[2px] items-center    rounded">
                                {COLOR_VARIANTS.map((variant) => (
                                    <div
                                        key={variant.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            emit('updateColor', variant.id);
                                        }}
                                        class={`
            h-[15px] 
            w-[15px] 
            rounded-full 
            flex 
            items-center 
            justify-center 
            cursor-pointer 
            transition-all 
            duration-300
            ${props.activeColorIndex === variant.id
                                                ? 'border border-gray-400'
                                                : 'border border-transparent'
                                            }
        `}
                                    >
                                        <div
                                            class="h-[10px] w-[10px] rounded-full"
                                            style={{ backgroundColor: variant.hex }}
                                        />
                                    </div>
                                ))}
                                <div class="relative">
                                    <select
                                        value={props.selectedVersion || "V1"}
                                        onChange={(e) => emit("updateVersion", e.target.value)}
                                        class="h-[22px] appearance-none rounded-[4px] bg-white/12 pl-2 pr-5 text-[10px] tracking-[0.08em] text-white outline-none"
                                    >
                                        {["V1", "V2", "V3", "V4"].map((v) => (
                                            <option class="bg-[#111827] text-white" value={v}>{v}</option>
                                        ))}
                                    </select>

                                    <svg
                                        class="pointer-events-none absolute right-1 mt-1 top-1/2 -translate-y-1/2"
                                        width="7"
                                        height="5"
                                        viewBox="0 0 7 5"
                                        fill="none"
                                    >
                                        <path
                                            d="M0.166275 0.570269L0.503184 0.188342C0.619935 0.0627926 0.756293 0 0.911946 0C1.07081 0 1.20555 0.0627926 1.31638 0.188342L3.49998 2.66298L5.68357 0.188413C5.79439 0.0628639 5.92916 7.14317e-05 6.08796 7.14317e-05C6.24369 7.14317e-05 6.38002 0.0628639 6.49679 0.188413L6.82927 0.57034C6.94311 0.69926 7 0.853753 7 1.03368C7 1.21695 6.94305 1.3697 6.82929 1.49188L3.90439 4.80654C3.79651 4.93548 3.66179 5 3.5 5C3.34125 5 3.20494 4.9355 3.09121 4.80654L0.16629 1.49188C0.0554562 1.36626 0 1.21353 0 1.03368C-1.57356e-05 0.857106 0.0554404 0.702702 0.166275 0.570269Z"
                                            fill="#D82570"
                                        />
                                    </svg>
                                </div>
                            </div>

                            <div class="flex items-center gap-2">
                                {props.rarity == "Rare" ? (

                                    <svg width="24" height="6" viewBox="0 0 24 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="24" height="6" rx="3" fill="#FF6767" />
                                    </svg>
                                ) : (<>
                                    {props.rarity == "Uncommon" ? (
                                        <>

                                            <svg width="24" height="6" viewBox="0 0 24 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="24" height="6" rx="3" fill="#67D2FF" />
                                            </svg>
                                        </>
                                    ) : (<>
                                        <svg width="24" height="6" viewBox="0 0 24 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="24" height="6" rx="3" fill="#5CFF04" />
                                        </svg>

                                    </>)}

                                </>)}

                                <div class={`${props.rarity === "Rare" ? "text-red-500" : props.rarity === "Uncommon" ? "text-blue-500" : "text-green-500"}  text-[8px]  rounded font-bold uppercase tracking-wide`}>

                                    {props.rarity}
                                </div>
                            </div>
                        </div>

                        <div class="flex gap-2">
                            <button class="flex flex-row justify-center items-center px-4 py-2 gap-[6px] cursor-pointer flex-1 bg-[#D82570] rounded-[4px] hover:bg-[#C92A64] font-semibold text-[14px] leading-[17px] tracking-[0.08em] text-white py-1.5 rounded transition-colors">
                                Buy Now
                            </button>
                            <button class="flex flex-row justify-center items-center px-4 py-2 gap-[6px] cursor-pointer  bg-white/12 rounded-[4px] hover:bg-[#4E4459]  items-center justify-center transition-colors">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12.5 7C14.43 7 16 5.43 16 3.5C16 1.57 14.43 0 12.5 0C10.57 0 9 1.57 9 3.5C9 5.43 10.57 7 12.5 7ZM11.5 3H12V2.5C12 2.224 12.224 2 12.5 2C12.776 2 13 2.224 13 2.5V3H13.5C13.776 3 14 3.224 14 3.5C14 3.776 13.776 4 13.5 4H13V4.5C13 4.776 12.776 5 12.5 5C12.224 5 12 4.776 12 4.5V4H11.5C11.224 4 11 3.776 11 3.5C11 3.224 11.224 3 11.5 3Z" fill="white" />
                                    <path d="M6.5 16C7.32843 16 8 15.3284 8 14.5C8 13.6716 7.32843 13 6.5 13C5.67157 13 5 13.6716 5 14.5C5 15.3284 5.67157 16 6.5 16Z" fill="white" />
                                    <path d="M11.5 16C12.3284 16 13 15.3284 13 14.5C13 13.6716 12.3284 13 11.5 13C10.6716 13 10 13.6716 10 14.5C10 15.3284 10.6716 16 11.5 16Z" fill="white" />
                                    <path d="M8.051 4H3.342L3.158 3.171C3.004 2.481 2.404 2 1.697 2H0.5C0.224 2 0 2.224 0 2.5C0 2.776 0.224 3 0.5 3H1.697C1.931 3 2.131 3.16 2.181 3.389L3.837 10.827C3.992 11.517 4.594 12 5.302 12H12.746C13.412 12 14.005 11.553 14.188 10.912L15.31 6.986C14.537 7.61 13.568 8 12.5 8C10.19 8 8.303 6.244 8.051 4Z" fill="white" />
                                </svg>

                            </button>
                        </div>
                    </div>
                </div>
            </div >
        );
    }
});


const ProductDetail = defineComponent({
    props: {
        title: String,
        category: String,
        collectionPoints: String,
        itemId: String,
        heartsCount: String,
        activeColorIndex: Number,
        badge: String,
        badgeType: String

    },
    emits: ['updateColor', 'updateVersion'],
    setup(props, { emit }) {
        const activeLevel = ref(1);


        const quantity = ref(1);
        const basePrice = 7099;
        const finalPrice = computed(() => basePrice * quantity.value);


        const hours = ref(2);
        const minutes = ref(21);
        const seconds = ref(4);

        const timerInterval = setInterval(() => {
            if (seconds.value > 0) {
                seconds.value--;
            } else {
                if (minutes.value > 0) {
                    minutes.value--;
                    seconds.value = 59;
                } else {
                    if (hours.value > 0) {
                        hours.value--;
                        minutes.value = 59;
                        seconds.value = 59;
                    } else {
                        clearInterval(timerInterval);
                    }
                }
            }
        }, 1000);

        onBeforeUnmount(() => {
            clearInterval(timerInterval);
        });

        const formattedTimer = computed(() => {
            const h = hours.value;
            const m = minutes.value.toString().padStart(2, '0');
            const s = seconds.value.toString().padStart(2, '0');
            return `${h}H : ${m}M : ${s}S`;
        });

        const activeVariant = computed(() =>
            COLOR_VARIANTS.find(v => v.id === props.activeColorIndex) || COLOR_VARIANTS[1]
        );

        return () => (
            <div
                class="h-full rounded-[8px] border border-white/10 overflow-visible flex flex-col"
                style={{
                    background: `linear-gradient(
                135deg,
                #17151D 0%,
                ${activeVariant.value.bgGlow} 100%
            )`
                }}
            >
                <div class="absolute top-[-0px] -right-[8px] z-0">
                    <svg width="121" height="140" viewBox="0 0 116 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M82.1422 127.956L68.0907 103.672L42.3962 90.3912L68.0907 77.1106L82.1422 52.826L96.1938 77.1106L121.888 90.3912L96.1938 103.672L82.1422 127.956Z" fill="white" fill-opacity="0.03" />
                        <path d="M26.4973 65.3481L17.1279 49.16L7.62939e-06 40.3046L17.1279 31.4492L26.4973 15.2611L35.8668 31.4492L52.9947 40.3046L35.8668 49.16L26.4973 65.3481Z" fill="white" fill-opacity="0.03" />
                        <path d="M82.1418 12.7567L77.4571 4.66269L68.8932 0.234997L77.4571 -4.1927L82.1418 -12.2868L86.8266 -4.1927L95.3905 0.234997L86.8266 4.66269L82.1418 12.7567Z" fill="white" fill-opacity="0.03" />
                    </svg>

                </div>
                {props.badge && (
                    <div
                        class={`absolute top-[-8px] left-[-8px] z-50
        flex items-center justify-center
        px-[6px] py-[2px]
        rounded-[4px]
        shadow-[0px_4px_4px_rgba(0,0,0,0.25)]
        ${props.badgeType === "new"
                                ? "bg-[#72D5FF]"
                                : props.badgeType === "exclusive"
                                    ? "bg-[#D82528]"
                                    : "bg-[#D88A25]"
                            }`}
                    >
                        <span
                            class={`font-['Barlow_Condensed'] font-bold text-[10px] leading-[12px] tracking-[0.08em] whitespace-nowrap ${props.badgeType === "new"
                                ? "text-[#101020]"
                                : "text-white"
                                }`}
                        >
                            {props.badge}
                        </span>
                    </div>
                )}
                <div class="p-0 flex gap-5">
                    <div class="relative w-[155px] h-[155px] rounded-[4px] overflow-hidden shrink-0">
                        <img
                            src={activeVariant.value.image}
                            class="w-full h-full object-cover"

                        />


                    </div>

                    <div class="flex-1 pr-4 pt-4">
                        <div class="flex justify-between">
                            <div>
                                <h2 class="font-semibold text-[14px] leading-[17px] text-box-trim[both] text-box-edge[cap] tracking-[0.08em] text-white">
                                    {props.title}
                                </h2>

                                <div class="flex gap-2 items-center mt-1.5">

                                    <span class="bg-[#DF3A76] text-white text-[9px] px-1.5 py-0.5 leading-[12px] tracking-[0.08em] rounded font-bold capitalise">Avatar</span>
                                    <span class="text-[#63B3ED] text-[10px] flex items-center gap-1 font-medium font-normal text-[10px] leading-[12px] tracking-[0.08em]">
                                        <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.78715 3.20154C6.71988 3.13682 6.62549 3.1074 6.53314 3.12244C6.4406 3.13742 6.36069 3.19494 6.31777 3.27748C6.17014 3.56145 5.98263 3.82241 5.76202 4.05309C5.78401 3.88645 5.79508 3.71881 5.79508 3.55072C5.79508 3.2282 5.75143 2.89631 5.66528 2.56414C5.38206 1.4731 4.63939 0.550424 3.62776 0.0327074C3.53968 -0.0123513 3.43474 -0.0107692 3.34808 0.0369262C3.26143 0.0846412 3.20468 0.172122 3.19691 0.269974C3.11804 1.26146 2.60226 2.16349 1.78101 2.74537C1.77015 2.75312 1.75936 2.76098 1.74857 2.76879C1.72622 2.78498 1.70515 2.80029 1.68546 2.81314C1.68239 2.81518 1.67933 2.81725 1.67633 2.81938C1.15983 3.18553 0.733658 3.67362 0.443829 4.23102C0.149324 4.79799 0 5.40641 0 6.03933C0 6.36175 0.043653 6.69364 0.129756 7.02587C0.584138 8.77699 2.17569 10 4.00012 10C6.20567 10 8 8.22324 8 6.03933C8 4.96237 7.56927 3.95455 6.78715 3.20154Z" fill="#80C8FB" />
                                        </svg>
                                        Hell Squad
                                    </span>
                                </div>
                            </div>

                            <div class="flex gap-3">
                                <div class="text-right">
                                    <div class=" font-semibold text-[14px] leading-[17px] text-right tracking-wider text-white">
                                        +2586
                                    </div>

                                    <div class="mx-auto font-normal text-[10px] leading-[12px] tracking-[0.08em] bg-gradient-to-b from-[#FE8C00] to-[#F83600] bg-clip-text text-transparent">
                                        Collection Points
                                    </div>
                                </div>

                                <div class="w-[3px] h-[30px] bg-gradient-to-b from-[#FE8C00] to-[#F83600] rounded-[4px]" />
                            </div>
                        </div>

                        <p class="mt-[16px] font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/48">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit.
                        </p>
                    </div>
                </div>

                <div class="px-5 flex flex-row gap-2 mt-[16px]">
                    <div class="flex flex-col justify-center items-start p-2 gap-2 w-full h-[59px] bg-white/3 rounded-[4px]">
                        <div class="relative w-full">
                            <select
                                value={props.selectedVersion || "V1"}
                                onChange={(e) => emit("updateVersion", e.target.value)}
                                class="h-[22px] w-full appearance-none rounded-[4px] bg-white/12 pl-2 pr-5 text-[10px] tracking-[0.08em] text-white outline-none truncate"
                            >
                                {["V1", "V2", "V3", "V4"].map((v) => (
                                    <option class="bg-[#111827] text-white" value={v}>{v}</option>
                                ))}

                            </select>

                            <svg
                                class="pointer-events-none absolute right-1 mt-1 top-1/2 -translate-y-1/2"
                                width="7"
                                height="5"
                                viewBox="0 0 7 5"
                                fill="none"
                            >
                                <path
                                    d="M0.166275 0.570269L0.503184 0.188342C0.619935 0.0627926 0.756293 0 0.911946 0C1.07081 0 1.20555 0.0627926 1.31638 0.188342L3.49998 2.66298L5.68357 0.188413C5.79439 0.0628639 5.92916 7.14317e-05 6.08796 7.14317e-05C6.24369 7.14317e-05 6.38002 0.0628639 6.49679 0.188413L6.82927 0.57034C6.94311 0.69926 7 0.853753 7 1.03368C7 1.21695 6.94305 1.3697 6.82929 1.49188L3.90439 4.80654C3.79651 4.93548 3.66179 5 3.5 5C3.34125 5 3.20494 4.9355 3.09121 4.80654L0.16629 1.49188C0.0554562 1.36626 0 1.21353 0 1.03368C-1.57356e-05 0.857106 0.0554404 0.702702 0.166275 0.570269Z"
                                    fill="#D82570"
                                />
                            </svg>
                        </div>

                        <div class="font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                            Variant
                        </div>
                    </div>

                    <div class="flex flex-col justify-center items-start p-2 gap-2 w-[155px] h-[59px] bg-white/3 rounded-[4px]">
                        <div class="flex items-center justify-between">
                            <div class="flex gap-[2px] items-center    rounded">
                                {COLOR_VARIANTS.map((variant) => (
                                    <div
                                        key={variant.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            emit('updateColor', variant.id);
                                        }}
                                        class={`
            h-[23px] 
            w-[23px] 
            rounded-full 
            flex 
            items-center 
            justify-center 
            cursor-pointer 
            transition-all 
            duration-300
            ${props.activeColorIndex === variant.id
                                                ? 'border border-gray-400'
                                                : 'border border-transparent'
                                            }
        `}
                                    >
                                        <div
                                            class="h-[15px] w-[15px] rounded-full"
                                            style={{ backgroundColor: variant.hex }}
                                        />
                                    </div>
                                ))}

                            </div>

                            <span class="text-[#DF3A76] text-xl">›</span>
                        </div>

                        <div class="font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                            Colors
                        </div>
                    </div>

                    <div class="flex flex-col justify-center items-start p-2 gap-2 w-full h-[59px] bg-white/3 rounded-[4px]">
                        <div class="relative w-full">
                            <select
                                value={props.activeColorIndex}
                                onChange={(e) => emit("updateColor", parseInt(e.target.value))}
                                class="h-[22px] w-full appearance-none rounded-[4px] bg-white/12 pl-2 pr-5 text-[10px] tracking-[0.08em] text-white outline-none truncate"
                            >
                                {COLOR_VARIANTS.map((v) => (
                                    <option class="bg-[#111827] text-white" value={v.id}>{v.bgName}</option>
                                ))}
                            </select>

                            <svg
                                class="pointer-events-none absolute right-1 mt-1 top-1/2 -translate-y-1/2"
                                width="7"
                                height="5"
                                viewBox="0 0 7 5"
                                fill="none"
                            >
                                <path
                                    d="M0.166275 0.570269L0.503184 0.188342C0.619935 0.0627926 0.756293 0 0.911946 0C1.07081 0 1.20555 0.0627926 1.31638 0.188342L3.49998 2.66298L5.68357 0.188413C5.79439 0.0628639 5.92916 7.14317e-05 6.08796 7.14317e-05C6.24369 7.14317e-05 6.38002 0.0628639 6.49679 0.188413L6.82927 0.57034C6.94311 0.69926 7 0.853753 7 1.03368C7 1.21695 6.94305 1.3697 6.82929 1.49188L3.90439 4.80654C3.79651 4.93548 3.66179 5 3.5 5C3.34125 5 3.20494 4.9355 3.09121 4.80654L0.16629 1.49188C0.0554562 1.36626 0 1.21353 0 1.03368C-1.57356e-05 0.857106 0.0554404 0.702702 0.166275 0.570269Z"
                                    fill="#D82570"
                                />
                            </svg>
                        </div>

                        <div class=" font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                            Background
                        </div>
                    </div>
                </div>

                <div class=" px-5 mt-4">
                    <div class="flex flex-col items-start px-2 py-[3px]  gap-2 w-full  bg-white/3 rounded-[4px] font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                        Get any random pattern
                    </div>
                </div>

                <div class="px-5 mt-4">
                    <div class="flex flex-row justify-between items-center pl-2 pr-0 py-[3px] gap-4 w-full h-[23px] bg-gradient-to-r from-[#FFEB67]/[0.06] to-transparent rounded-[4px]">
                        <div class="flex items-center gap-3">
                            <span class="text-[#F6D35A] text-[14px]">
                                Item ID
                            </span>

                            <span class="text-white font-semibold tracking-[0.08em]">
                                {props.itemId}
                            </span>
                        </div>

                        <span class="text-white/60">
                            ♡ {props.heartsCount}k
                        </span>
                    </div>
                </div>

                <div class="px-5 mt-6 ">
                    <div class="flex items-center justify-between   bg-white/3 rounded-[4px] p-[8px]">

                        <div class="flex flex-col">
                            <div class="flex gap-[2px] bg-[#15151A] p-[2px] rounded-[6px]">
                                {["LvL 0", "LvL 1", "LvL 2", "LvL 3"].map((lvl, index) => (
                                    <button
                                        onClick={() => activeLevel.value = index}
                                        class={`h-[32px] px-3 rounded-[4px] text-[12px] transition-colors ${activeLevel.value === index
                                            ? "bg-white text-[#17151D] font-bold"
                                            : "bg-transparent text-white/40 hover:text-white"
                                            }`}
                                    >
                                        {lvl}
                                    </button>
                                ))}
                            </div>
                            <div class="font-normal mt-2 text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                                Animation Level
                            </div>
                        </div>
                        <div class="flex flex-col items-end mt-1">
                            <div class="flex items-center gap-2">
                                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M25.9848 10.5356C25.9267 10.0054 25.7051 9.38756 25.3264 8.69957C25.1814 8.43576 25.0143 8.16428 24.8291 7.88831L25.4869 7.05476C25.5003 7.03765 25.5127 7.02005 25.5243 7.00202C25.6346 6.83802 25.7461 6.55595 25.6616 6.13534C25.4278 4.97171 23.7325 3.16928 22.256 2.06414C21.6554 1.61478 20.5294 0.86085 19.7351 0.86085C19.3678 0.86085 19.1436 1.01781 19.0187 1.1529C19.0037 1.16829 18.9893 1.1846 18.9756 1.20185L18.3894 1.94475C16.391 0.811762 14.8668 0.634273 14.1818 1.50403L14.1734 1.51493L10.7798 5.81696L4.29362 0L1.04993 4.11971L3.74654 6.53814L0 11.2964L3.78193 14.688L3.76749 14.7063C3.58714 14.935 3.3874 15.3468 3.45984 16.0098C3.55376 16.8693 4.07507 17.9118 4.84242 18.9831L4.19333 19.8056C4.06255 19.9712 3.92613 20.2652 4.01852 20.7249C4.25238 21.8888 5.94745 23.691 7.42367 24.7958C8.02452 25.2456 9.1512 26 9.9457 26C10.3501 26 10.5816 25.8143 10.7045 25.6586L11.3953 24.7832C11.7177 24.9526 12.0287 25.0977 12.3233 25.2147C13.0061 25.4864 13.5457 25.5917 13.9719 25.5917C14.6462 25.5917 15.0367 25.3281 15.2617 25.0427L25.6775 11.839C25.8576 11.6102 26.0571 11.1985 25.9848 10.5356Z" fill="#2C295E" />
                                    <path d="M9.52826 23.6134C7.99514 22.5086 6.39151 20.9901 5.21581 19.4817L4.64206 20.2087C4.57628 20.292 4.55722 20.4198 4.59217 20.5937C4.76435 21.4508 6.18293 23.1027 7.76062 24.2834C9.01861 25.225 9.99782 25.5828 10.2563 25.2554L10.8627 24.4868C10.4336 24.2353 9.98957 23.9455 9.54003 23.6221L9.52826 23.6134Z" fill="#9946FF" />
                                    <path d="M20.2827 9.89978C17.2604 7.72545 14.6524 4.5172 14.4575 2.73418C14.4182 2.37341 14.4805 2.09848 14.6302 1.90771L14.6289 1.90944L11.2289 6.21961L18.2316 12.4998L20.2827 9.89978Z" fill="#D82570" />
                                    <path d="M24.0818 7.86401L25.0386 6.65159C25.0354 6.65562 25.0316 6.65907 25.0282 6.66289C25.0284 6.66263 25.0286 6.66229 25.0289 6.66201C24.7572 6.9704 23.7866 6.6105 22.5429 5.67969C20.9652 4.49889 19.5466 2.84702 19.3744 1.98996C19.3409 1.82322 19.3577 1.69943 19.4171 1.616C19.4169 1.61632 19.4166 1.61659 19.4163 1.61691C19.4191 1.613 19.4214 1.60871 19.4244 1.60498L18.5266 2.74256L18.5266 2.74257L17.9584 3.46266C17.8926 3.54596 17.8735 3.67374 17.9084 3.84757C18.0806 4.70469 19.4992 6.35656 21.0769 7.53737C22.3349 8.47886 23.3141 8.83682 23.5726 8.50926L24.0818 7.86401C24.0843 7.86752 24.0843 7.86752 24.0818 7.86401Z" fill="#D82570" />
                                    <path d="M11.2339 21.371L4.23095 15.0907L4.21616 15.1094C4.06565 15.3003 4.00281 15.5756 4.0423 15.9374C4.2372 17.7204 6.84523 20.9287 9.86751 23.1031V23.1033L11.2339 21.371Z" fill="#D82570" />
                                    <path d="M22.9283 11.4195C22.9172 11.415 22.9056 11.4099 22.8945 11.4054C22.8372 11.382 22.7795 11.3583 22.7208 11.3327C22.7013 11.3242 22.6815 11.3152 22.6618 11.3065C22.6396 11.2967 22.6176 11.2872 22.5953 11.277C22.5862 11.2729 22.5769 11.2687 22.5677 11.2645C22.558 11.2601 22.5484 11.2558 22.5387 11.2514C22.4978 11.2324 22.4558 11.2124 22.4136 11.1923C22.4017 11.1866 22.39 11.1813 22.3781 11.1755C22.3693 11.1713 22.3605 11.1669 22.3517 11.1626C22.3287 11.1513 22.3058 11.14 22.2823 11.1285C22.2182 11.0968 22.1533 11.0637 22.0875 11.0292C22.0412 11.005 21.994 10.9793 21.9471 10.9539C21.4284 10.6734 20.8693 10.3219 20.2825 9.89978L18.1192 12.6422L17.1954 13.8155L17.1977 13.8175L12.2268 20.1308L12.2245 20.1287L11.2411 21.3776L11.2337 21.371L9.86731 23.1032C10.8519 23.8116 11.7589 24.3228 12.528 24.6283H12.528L22.9283 11.4195Z" fill="#D82570" />
                                    <path d="M25.1946 11.4765C25.1798 11.4932 25.164 11.5089 25.1473 11.5238C25.1217 11.5469 25.0949 11.5683 25.0661 11.5885C25.0467 11.6017 25.0261 11.6143 25.0048 11.6258C24.9588 11.6521 24.9088 11.6743 24.8558 11.6932C24.825 11.7038 24.7929 11.7133 24.7601 11.7216C24.6931 11.7382 24.6219 11.7497 24.546 11.7563C24.5079 11.7599 24.4691 11.7615 24.4289 11.7626C24.12 11.7691 23.7468 11.7019 23.3227 11.5627C23.2903 11.5528 23.2579 11.5418 23.225 11.5301C23.1291 11.4968 23.0301 11.4601 22.9288 11.4194C22.9288 11.4194 22.9287 11.4194 22.9287 11.4194L12.5285 24.6283L12.5284 24.6283C13.4244 24.9847 14.1321 25.0615 14.5564 24.8465C14.5602 24.8446 14.5644 24.8432 14.5681 24.8413C14.5792 24.8354 14.589 24.8281 14.5998 24.8219C14.6204 24.8098 14.6414 24.7982 14.6605 24.7847C14.6677 24.7796 14.6738 24.7734 14.6808 24.7681C14.702 24.7519 14.7232 24.7357 14.7424 24.7176C14.7437 24.7163 14.7447 24.7148 14.746 24.7135C14.7701 24.6905 14.7927 24.666 14.8134 24.6398L23.4983 13.6304L25.2289 11.4366C25.2181 11.4503 25.2064 11.4637 25.1946 11.4765Z" fill="#D82570" />
                                    <path d="M25.4128 10.7821C25.4118 10.7264 25.4091 10.6691 25.4025 10.6086C25.3529 10.156 25.1485 9.61187 24.8207 9.0164C24.6187 8.64889 24.3694 8.26159 24.0817 7.8642L23.5725 8.50947C23.314 8.83702 22.3347 8.47907 21.0768 7.53758C19.4991 6.35677 18.0805 4.70489 17.9083 3.84777C17.8734 3.67393 17.8925 3.54615 17.9583 3.46287L18.5265 2.74278C18.3019 2.60537 18.0829 2.47933 17.871 2.36594C16.2796 1.51413 15.0742 1.34371 14.6308 1.90678C14.6305 1.90712 14.6304 1.90751 14.6301 1.90783C14.4805 2.09859 14.4181 2.37352 14.4574 2.7343C14.6524 4.51733 17.2604 7.72557 20.2827 9.89989C20.8695 10.322 21.4286 10.6735 21.9473 10.954C21.9943 10.9794 22.0414 11.0051 22.0877 11.0293C22.1535 11.0638 22.2184 11.0969 22.2825 11.1286C22.306 11.1401 22.3289 11.1514 22.3519 11.1627C22.3607 11.167 22.3696 11.1714 22.3783 11.1756C22.3904 11.1814 22.4019 11.1867 22.4138 11.1924C22.456 11.2125 22.498 11.2325 22.5389 11.2515C22.5486 11.2559 22.5582 11.2602 22.5679 11.2646C22.5771 11.2688 22.5865 11.273 22.5955 11.2771C22.6178 11.2873 22.6398 11.2968 22.662 11.3066C22.6817 11.3153 22.7015 11.3243 22.721 11.3328C22.7797 11.3584 22.8374 11.3821 22.8947 11.4055C22.9058 11.41 22.9174 11.4151 22.9285 11.4196C22.9285 11.4196 22.9285 11.4196 22.9285 11.4196C23.0299 11.4603 23.1288 11.4969 23.2247 11.5303C23.2577 11.5419 23.29 11.5529 23.3224 11.5629C23.7465 11.7021 24.1197 11.7693 24.4286 11.7628C24.4688 11.7617 24.5076 11.76 24.5457 11.7565C24.6216 11.7498 24.6929 11.7383 24.7598 11.7217C24.7926 11.7135 24.8247 11.704 24.8556 11.6933C24.9086 11.6744 24.9585 11.6523 25.0045 11.6259C25.0259 11.6145 25.0464 11.6019 25.0658 11.5887C25.0946 11.5684 25.1215 11.5471 25.147 11.524C25.1637 11.5091 25.1796 11.4934 25.1943 11.4767C25.2061 11.4639 25.2178 11.4504 25.2286 11.4368C25.2301 11.4349 25.2312 11.4328 25.2327 11.4309C25.3551 11.2722 25.4174 11.0561 25.4128 10.7821Z" fill="#9946FF" />
                                    <path d="M19.3744 1.99008C19.5467 2.84714 20.9652 4.49902 22.5429 5.67981C23.7866 6.61062 24.7572 6.97053 25.0289 6.66213C25.0536 6.63402 25.0723 6.60006 25.0851 6.56074C25.0867 6.55571 25.0886 6.5509 25.0901 6.54568C25.0927 6.53602 25.0948 6.52579 25.0967 6.5155C25.0982 6.5079 25.0996 6.50026 25.1007 6.4923C25.1019 6.48266 25.1029 6.47278 25.1037 6.46265C25.1044 6.45271 25.1047 6.44247 25.1049 6.43203C25.105 6.42262 25.1052 6.41324 25.1049 6.40343C25.1044 6.39036 25.1033 6.3767 25.1021 6.36292C25.1013 6.35462 25.1009 6.34661 25.0999 6.33804C25.0971 6.31507 25.0934 6.29141 25.0884 6.26657C24.9163 5.40974 23.4978 3.75792 21.9195 2.57662C21.8743 2.5428 21.8296 2.50994 21.7851 2.47764C21.771 2.46733 21.7569 2.45732 21.7428 2.44716C21.7125 2.42533 21.6823 2.40377 21.6523 2.38264C21.6362 2.3713 21.6202 2.36009 21.6042 2.34895C21.5755 2.32892 21.5469 2.30928 21.5185 2.28991C21.5035 2.27969 21.4885 2.26935 21.4736 2.25932C21.439 2.236 21.4048 2.21328 21.3708 2.19098C21.3629 2.18583 21.3549 2.1804 21.3471 2.17532C21.3064 2.14884 21.2662 2.12325 21.2265 2.09826C21.212 2.08917 21.1978 2.08049 21.1835 2.07161C21.1576 2.05554 21.1318 2.03967 21.1062 2.02426C21.0898 2.01433 21.0736 2.00463 21.0573 1.99497C21.0336 1.98091 21.0102 1.96718 20.9869 1.95368C20.9711 1.94453 20.9553 1.93533 20.9396 1.92645C20.9142 1.91197 20.8891 1.89806 20.8641 1.88427C20.8514 1.87726 20.8384 1.86993 20.8258 1.8631C20.7908 1.84409 20.7562 1.82585 20.7221 1.80824C20.7067 1.80029 20.6917 1.79287 20.6765 1.78522C20.6564 1.77505 20.6363 1.76495 20.6165 1.7553C20.5998 1.74716 20.5833 1.73933 20.5669 1.73156C20.5491 1.72309 20.5314 1.71487 20.5138 1.70684C20.4973 1.69928 20.4808 1.69175 20.4645 1.68456C20.4475 1.67704 20.4308 1.66996 20.4141 1.66286C20.3981 1.65608 20.382 1.64907 20.3664 1.64269C20.3377 1.63098 20.3096 1.61993 20.2819 1.60953C20.2651 1.60319 20.2488 1.59754 20.2324 1.5917C20.2192 1.58702 20.206 1.58226 20.1931 1.57789C20.1764 1.57223 20.16 1.567 20.1438 1.56186C20.1319 1.55811 20.1201 1.55448 20.1084 1.55101C20.092 1.54613 20.0757 1.5414 20.0598 1.53706C20.0495 1.53427 20.0395 1.53182 20.0295 1.52927C19.9713 1.51451 19.9165 1.50359 19.8651 1.49657C19.8584 1.49566 19.8516 1.49455 19.845 1.49377C19.8298 1.49195 19.8151 1.49072 19.8006 1.48962C19.7934 1.48908 19.7863 1.48858 19.7793 1.48821C19.765 1.48746 19.7509 1.48698 19.7373 1.48694C19.7314 1.48692 19.7258 1.48713 19.7201 1.48725C19.6719 1.48824 19.628 1.49381 19.5888 1.50426C19.5867 1.50482 19.5844 1.50522 19.5824 1.50581C19.5707 1.50909 19.5597 1.51309 19.5489 1.51725C19.545 1.51876 19.5411 1.52023 19.5373 1.52184C19.527 1.52622 19.5172 1.53098 19.5078 1.53619C19.5044 1.53802 19.5013 1.54003 19.4981 1.54197C19.4885 1.54774 19.4792 1.55367 19.4705 1.56034C19.4705 1.56034 19.4705 1.56035 19.4705 1.56038C19.4499 1.57633 19.4321 1.59494 19.417 1.61614C19.3577 1.69956 19.3409 1.82335 19.3744 1.99008Z" fill="#CBA0FF" />
                                    <path d="M14.5201 11.4161C13.4569 11.9512 12.3422 12.3653 11.1766 12.5597C10.6012 12.6553 10.019 12.6975 9.43666 12.6975C9.41248 12.6975 9.38823 12.6974 9.36404 12.6973C6.96789 12.6825 4.57975 11.9469 2.54218 10.6017L7.12372 4.78296L14.5201 11.4161Z" fill="#9946FF" />
                                    <path d="M8.93612 5.70428C9.0681 5.82256 9.26492 5.80439 9.37584 5.66354C9.48674 5.52269 9.46964 5.31262 9.33766 5.19426L8.46356 4.41036C8.33165 4.29201 8.13476 4.31025 8.02392 4.4511C7.91302 4.59188 7.93012 4.80201 8.06202 4.92031L8.93612 5.70428Z" fill="#CBE8EE" />
                                    <path d="M10.8026 7.37823C10.9345 7.49651 11.1314 7.47834 11.2423 7.33749C11.3532 7.19664 11.3361 6.98657 11.2041 6.86821L10.33 6.08431C10.1981 5.96596 10.0012 5.9842 9.89037 6.12505C9.77947 6.26583 9.79658 6.47596 9.92849 6.59426L10.8026 7.37823Z" fill="#CBE8EE" />
                                    <path d="M12.5789 8.97144C12.7109 9.08979 12.9077 9.07155 13.0186 8.93076C13.1295 8.78991 13.1124 8.57985 12.9805 8.46148L12.1064 7.67758C11.9744 7.55922 11.7776 7.57747 11.6667 7.71826C11.5558 7.85911 11.5728 8.06917 11.7048 8.18754L12.5789 8.97144Z" fill="#CBE8EE" />
                                    <path d="M14.8933 10.6118C15.0042 10.4709 14.9871 10.2609 14.8552 10.1425L13.9811 9.35861C13.8491 9.24025 13.6523 9.25851 13.5413 9.39929C13.4305 9.54014 13.4475 9.75019 13.5795 9.86856L14.4536 10.6525C14.5856 10.7708 14.7824 10.7526 14.8933 10.6118Z" fill="#CBE8EE" />
                                    <path d="M16.8773 12.3912C16.9882 12.2504 16.9711 12.0403 16.8391 11.9219L15.9651 11.138C15.8331 11.0197 15.6362 11.0379 15.5253 11.1787C15.4145 11.3196 15.4315 11.5296 15.5635 11.648L16.4376 12.4319C16.5696 12.5502 16.7664 12.532 16.8773 12.3912Z" fill="#CBE8EE" />
                                    <path d="M2.4715 12.0196C2.33953 11.9013 2.14264 11.9195 2.03179 12.0603C1.92089 12.2012 1.93799 12.4112 2.0699 12.5296L2.944 13.3135C3.07597 13.4319 3.27287 13.4136 3.38371 13.2728C3.49461 13.132 3.47751 12.9218 3.34561 12.8036L2.4715 12.0196Z" fill="#CBE8EE" />
                                    <path d="M4.81102 14.9877C4.94294 15.1061 5.13984 15.0878 5.25067 14.947C5.36156 14.8062 5.34447 14.596 5.21255 14.4778L4.33845 13.6938C4.20647 13.5755 4.00958 13.5937 3.89873 13.7345C3.78784 13.8754 3.80493 14.0854 3.93685 14.2038L4.81102 14.9877Z" fill="#CBE8EE" />
                                    <path d="M7.02739 16.5402C7.13828 16.3994 7.12119 16.1893 6.98921 16.071L6.11511 15.2871C5.9832 15.1687 5.78631 15.187 5.67547 15.3278C5.56457 15.4686 5.58167 15.6787 5.71359 15.797L6.58767 16.581C6.71966 16.6993 6.91649 16.6811 7.02739 16.5402Z" fill="#CBE8EE" />
                                    <path d="M8.90145 18.2214C9.01234 18.0806 8.99525 17.8705 8.86327 17.7521L7.98917 16.9682C7.85726 16.8499 7.66037 16.8681 7.54946 17.009C7.43863 17.1498 7.45566 17.3599 7.58763 17.4782L8.46173 18.2621C8.59372 18.3804 8.79055 18.3622 8.90145 18.2214Z" fill="#CBE8EE" />
                                    <path d="M10.8854 20.0005C10.9963 19.8597 10.9792 19.6495 10.8472 19.5312L9.97314 18.7473C9.84124 18.6289 9.64433 18.6472 9.5335 18.788C9.4226 18.9288 9.4397 19.1389 9.57161 19.2573L10.4457 20.0412C10.5777 20.1595 10.7745 20.1413 10.8854 20.0005Z" fill="#CBE8EE" />
                                    <path d="M17.198 13.8176L14.5204 11.4164C13.4572 11.9514 12.3424 12.3655 11.1769 12.5599C10.6014 12.6556 10.0193 12.6978 9.4369 12.6978C9.41273 12.6978 9.38848 12.6977 9.36429 12.6975C6.96813 12.6827 4.58 11.9471 2.54242 10.6019L2.15308 11.0964L12.2248 20.1288L12.2271 20.131L17.198 13.8176Z" fill="#CBA0FF" />
                                    <path d="M17.6358 8.73511C16.233 7.57724 15.0739 6.13585 14.2197 4.47707C14.07 4.18645 13.653 4.4461 13.8029 4.73707C14.6751 6.43056 15.862 7.91693 17.2945 9.09931C17.5372 9.29967 17.8812 8.93769 17.6358 8.73511Z" fill="white" />
                                    <path d="M9.33508 22.0659C9.59284 22.2524 9.83467 21.8064 9.57872 21.6212C8.26626 20.6717 7.11763 19.4854 6.18837 18.1141C6.00805 17.8479 5.58907 18.1048 5.77156 18.3741C6.75178 19.8206 7.95024 21.0641 9.33508 22.0659Z" fill="white" />
                                    <path d="M18.3642 3.5986C18.2385 3.73269 18.4335 3.94089 18.5592 3.80671C18.8038 3.54576 19.0485 3.28476 19.2931 3.02381C19.4188 2.88971 19.2238 2.68152 19.098 2.81562C18.8535 3.07665 18.6089 3.33759 18.3642 3.5986Z" fill="white" />
                                    <path d="M24.384 10.5275C20.5931 9.43276 17.3509 6.56522 15.6325 2.79737C15.5548 2.62705 15.3169 2.77618 15.3943 2.946C17.1424 6.7788 20.4559 9.69816 24.3106 10.8114C24.4821 10.8609 24.5553 10.577 24.384 10.5275Z" fill="#2C295E" />
                                </svg>

                                <span class="text-white/60 text-xs">x</span>
                                <span class="text-white font-medium text-sm">31</span>
                            </div>
                            <div class="font-normal mt-2 text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                                Required Material
                            </div>
                        </div>
                    </div>

                </div>

                <div class="px-5 mt-6 flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center gap-1.5">
                            <svg width="21" height="16" viewBox="0 0 21 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.64018 13.8732C8.36077 13.6199 7.9524 13.5566 7.58702 13.7043C7.56553 13.7043 7.56553 13.7043 7.54403 13.7043C7.54403 13.7043 7.54403 13.7043 7.54403 13.6832C7.56553 13.1766 7.15716 12.7333 6.64133 12.6911C6.51237 12.6911 6.38341 12.7122 6.25446 12.7544C6.104 12.7755 6.14699 12.6488 6.14699 12.6488C6.34043 12.1633 6.1255 11.6356 5.63116 11.4245C5.37324 11.319 5.07234 11.3401 4.81443 11.4667C4.70696 11.4878 4.72845 11.3823 4.72845 11.3823C4.98637 10.939 4.83592 10.3901 4.40606 10.1368C3.9762 9.90462 3.46037 10.0102 3.15947 10.3901L2.40721 11.2978C2.08482 11.6989 2.1493 12.29 2.53617 12.6066C2.53617 12.6066 2.53617 12.6066 2.55766 12.6277L2.66513 12.7122C2.96603 12.9444 3.39589 12.9655 3.71829 12.7755C3.73978 12.7544 3.76127 12.7755 3.78276 12.7966V12.8388C3.71829 13.1766 3.84724 13.5354 4.12665 13.7465L4.21262 13.8099C4.51353 14.0421 4.9004 14.0632 5.24429 13.9154C5.26578 13.8943 5.28727 13.9154 5.30877 13.9365V13.9576C5.26578 14.2743 5.39474 14.5909 5.65265 14.802L5.71713 14.8442C6.01803 15.0764 6.40491 15.0975 6.74879 14.9498C6.77029 14.9287 6.81327 14.9498 6.81327 14.9709V14.992C6.85626 15.2242 6.98522 15.4353 7.17865 15.5831L7.22164 15.6253C7.6515 15.9419 8.2533 15.8786 8.5757 15.4564C8.59719 15.4142 8.61868 15.3931 8.66167 15.3509L8.79063 15.1187C9.04854 14.6965 8.98406 14.1898 8.64018 13.8732ZM17.3018 11.5723C17.2589 11.5089 17.2159 11.4456 17.1729 11.4034L16.4851 10.5801L10.9399 3.95175C10.8754 3.88842 10.7895 3.86731 10.7035 3.90953L8.03837 5.36608C7.17865 5.83049 6.16848 5.91493 5.24429 5.57718C4.74995 5.4083 4.34158 5.00722 4.14814 4.52171C3.99769 4.01508 4.06217 3.48734 4.32009 3.02293C4.38457 2.89628 4.34158 2.74851 4.23412 2.68518C4.19113 2.66407 4.14814 2.66407 4.10516 2.64296H0.515832C0.236423 2.64296 0 2.87517 0 3.14959V10.179C4.42105e-08 10.4535 0.236423 10.6646 0.515832 10.6646H1.61197L2.38572 9.73574C3.0735 8.91247 4.32009 8.80693 5.15831 9.48243C5.45922 9.73574 5.69564 10.0735 5.8031 10.4535C6.46939 10.6223 6.98522 11.129 7.15716 11.7834C7.63001 11.9311 8.05987 12.2267 8.29629 12.67C8.70466 12.7333 9.09153 12.9233 9.39243 13.2188C10.0157 13.8521 10.1447 14.8442 9.67184 15.6042L9.56437 15.7942C10.0587 16.153 10.768 16.0264 11.1334 15.5408C11.3053 15.2875 11.3698 14.992 11.3268 14.6965C11.3268 14.6965 11.3268 14.6754 11.3268 14.6543H11.3483L11.4343 14.7387C11.8211 15.1187 12.4229 15.182 12.8958 14.8865C13.2612 14.6331 13.4331 14.1898 13.3471 13.7677V13.7465H13.3686L13.4546 13.831C13.8415 14.211 14.4433 14.2743 14.9161 13.9787C15.2815 13.7254 15.4535 13.2821 15.389 12.8599C15.389 12.8388 15.389 12.8388 15.389 12.8177H15.4105L15.4964 12.9022C15.8618 13.261 16.4206 13.3244 16.872 13.071C17.4523 12.7966 17.6242 12.1 17.3018 11.5723ZM20.5043 2.64296H19.5371C19.1287 2.64296 18.7204 2.57964 18.355 2.43187L12.5089 0.236485C11.3268 -0.206814 9.99423 -0.0168286 9.00556 0.722003L5.33026 3.46623C5.26578 3.52956 5.2013 3.614 5.15831 3.69844C5.00786 4.03619 5.15831 4.43727 5.5237 4.60614C6.18998 4.88057 6.94223 4.85946 7.56553 4.5006L10.682 2.76962C10.9184 2.64296 11.2193 2.70629 11.3913 2.89628L18.2046 11.0234C18.269 11.0867 18.3765 11.1079 18.441 11.0445L18.7204 10.8123C18.8708 10.7068 19.0428 10.6434 19.2147 10.6434H20.4828C20.7622 10.6434 20.9771 10.4324 20.9986 10.1579V3.14959C21.0201 2.87517 20.7837 2.64296 20.5043 2.64296Z" fill="#D82570" />
                            </svg>

                            <span class="text-white text-[13px] font-medium tracking-wide">Tradable</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M3.39602 2.90909C3.31506 2.67733 3.27273 2.43155 3.27273 2.18182C3.27273 1.60735 3.49673 1.05383 3.89955 0.643693C4.30279 0.233113 4.85253 0 5.42857 0C6.73381 0 7.54366 0.886153 8 1.65254C8.45634 0.886153 9.26619 0 10.5714 0C11.1475 0 11.6972 0.233113 12.1005 0.643693C12.5033 1.05383 12.7273 1.60735 12.7273 2.18182C12.7273 2.43156 12.6849 2.67733 12.604 2.90909L14.2011 2.90909C14.3538 2.90908 14.5027 2.90906 14.6293 2.9177C14.7677 2.92715 14.9319 2.94931 15.1021 3.01982C15.4585 3.16744 15.7417 3.45061 15.8893 3.80701C15.9598 3.97722 15.9819 4.14139 15.9914 4.27984C16 4.40637 16 4.55521 16 4.70788V4.74667C16 4.89933 16 5.04819 15.9914 5.17471C15.9819 5.31317 15.9598 5.47733 15.8893 5.64754C15.7417 6.00395 15.4585 6.28711 15.1021 6.43474C14.9319 6.50524 14.7677 6.5274 14.6293 6.53685C14.5027 6.54549 14.3538 6.54547 14.2011 6.54546H1.79893C1.64617 6.54547 1.49735 6.54549 1.37075 6.53685C1.2323 6.5274 1.06813 6.50524 0.89792 6.43474C0.541516 6.28711 0.258353 6.00395 0.110726 5.64754C0.0402215 5.47733 0.0180589 5.31317 0.00861245 5.17471C-2.25393e-05 5.04816 -1.09837e-05 4.89934 8.77371e-07 4.74664V4.70795C-1.08973e-05 4.55526 -2.23687e-05 4.4064 0.00861253 4.27984C0.0180591 4.14139 0.0402217 3.97722 0.110726 3.80701C0.258354 3.45061 0.541516 3.16744 0.89792 3.01982C1.06813 2.94931 1.2323 2.92715 1.37075 2.9177C1.49732 2.90907 1.64622 2.90908 1.79893 2.90909L3.39602 2.90909ZM5.42857 1.45455C5.24685 1.45455 5.06986 1.52792 4.93729 1.6629C4.80428 1.79833 4.72727 1.98475 4.72727 2.18182C4.72727 2.37889 4.80428 2.56531 4.93729 2.70073C5.06986 2.83571 5.24685 2.90909 5.42857 2.90909H7.00672C6.95408 2.78447 6.8935 2.65539 6.8244 2.52747C6.47104 1.87332 6.01743 1.45455 5.42857 1.45455ZM8.99327 2.90909C9.04592 2.78447 9.1065 2.65539 9.1756 2.52747C9.52896 1.87332 9.98257 1.45455 10.5714 1.45455C10.7532 1.45455 10.9301 1.52792 11.0627 1.6629C11.1957 1.79833 11.2727 1.98475 11.2727 2.18182C11.2727 2.37889 11.1957 2.56531 11.0627 2.70073C10.9301 2.83571 10.7532 2.90909 10.5714 2.90909H8.99327Z" fill="#D82570" />
                                <path d="M1.45455 8.72727C1.45455 8.32561 1.78016 8 2.18182 8H6.69091C6.89456 8 6.99639 8 7.07418 8.03963C7.1426 8.0745 7.19823 8.13013 7.23309 8.19855C7.27273 8.27634 7.27273 8.37816 7.27273 8.58182V15.4182C7.27273 15.6218 7.27273 15.7237 7.23309 15.8015C7.19823 15.8699 7.1426 15.9255 7.07418 15.9604C6.99639 16 6.89456 16 6.69091 16H4.48099C4.09769 16 3.7669 16 3.49453 15.9778C3.207 15.9543 2.92103 15.9024 2.64584 15.7622C2.23531 15.553 1.90153 15.2192 1.69235 14.8087C1.55214 14.5335 1.50027 14.2475 1.47678 13.96C1.45452 13.6876 1.45454 13.3569 1.45455 12.9735L1.45455 8.72727Z" fill="#D82570" />
                                <path d="M12.5055 15.9778C12.2331 16 11.9023 16 11.5189 16H9.30909C9.10543 16 9.0036 16 8.92582 15.9604C8.8574 15.9255 8.80177 15.8699 8.7669 15.8015C8.72727 15.7237 8.72727 15.6218 8.72727 15.4182V8.58182C8.72727 8.37816 8.72727 8.27634 8.7669 8.19855C8.80177 8.13013 8.8574 8.0745 8.92582 8.03963C9.0036 8 9.10543 8 9.30909 8H13.8182C14.2198 8 14.5455 8.32561 14.5455 8.72727V12.9735C14.5455 13.3569 14.5455 13.6876 14.5232 13.96C14.4997 14.2475 14.4479 14.5335 14.3076 14.8087C14.0985 15.2192 13.7647 15.553 13.3542 15.7622C13.079 15.9024 12.793 15.9543 12.5055 15.9778Z" fill="#D82570" />
                            </svg>

                            <span class="text-white text-[13px] font-medium tracking-wide">Giftable</span>
                        </div>
                    </div>

                    <div class="flex items-center gap-1.5">
                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.83412 1.6C4.37279 1.6 1.56682 4.46538 1.56682 8C1.56682 11.5346 4.37279 14.4 7.83412 14.4C10.8042 14.4 13.2917 12.2903 13.938 9.45831L13.6368 9.76577C13.3308 10.0781 12.8348 10.0781 12.5289 9.7656C12.223 9.45314 12.2231 8.9466 12.5291 8.63423L14.0964 7.03423C14.2433 6.88422 14.4426 6.79997 14.6503 6.8C14.8581 6.80003 15.0574 6.88435 15.2043 7.0344L16.7706 8.6344C17.0765 8.94686 17.0764 9.4534 16.7705 9.76577C16.4645 10.0781 15.9684 10.0781 15.6626 9.7656L15.5097 9.60942C14.7802 13.2563 11.6209 16 7.83412 16C3.50745 16 0 12.4183 0 8C0 3.58172 3.50745 0 7.83412 0C10.7093 0 13.2217 1.58207 14.5836 3.93638C14.8037 4.3168 14.6801 4.80735 14.3075 5.03207C13.935 5.25679 13.4546 5.13057 13.2346 4.75016C12.1429 2.86295 10.1325 1.6 7.83412 1.6Z" fill="#D82570" />
                            <path d="M8.61753 4C8.61753 3.55817 8.26679 3.2 7.83412 3.2C7.40145 3.2 7.05071 3.55817 7.05071 4V8C7.05071 8.26748 7.18162 8.51727 7.39956 8.66564L9.7498 10.2656C10.1098 10.5107 10.5962 10.4114 10.8362 10.0438C11.0762 9.67614 10.9789 9.17944 10.6189 8.93436L8.61753 7.57185V4Z" fill="#D82570" />
                        </svg>


                        <span class="text-white text-[13px] font-medium tracking-wide border-b border-dashed border-white/50 pb-[1px]">36 Days</span>
                        <span class="text-white/30 text-[13px] ml-1">(Limited)</span>
                    </div>
                </div>

                <div class="px-5 mt-5">
                    <div class="relative h-[48px] rounded-[6px] box-border border border-white/12 rounded-[4px] flex items-center justify-between px-4 overflow-hidden">
                        <div class="flex items-center gap-2 z-10">
                            <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M6.4205 6L7.1796 5.2639C8.34518 4.13364 9 2.60067 9 1.00224C9 0.448718 8.53726 0 7.96644 0H1.03356C0.462741 0 0 0.448719 0 1.00224C0 2.60067 0.654817 4.13364 1.8204 5.2639L2.5795 6L1.8204 6.7361C0.654817 7.86636 0 9.39933 0 10.9978C0 11.5513 0.462741 12 1.03356 12H7.96644C8.53726 12 9 11.5513 9 10.9978C9 9.39933 8.34518 7.86636 7.1796 6.7361L6.4205 6ZM5.06249 5.454C5.1613 5.45405 5.21071 5.45407 5.26131 5.44504C5.33673 5.43159 5.41535 5.40003 5.47851 5.35786C5.52089 5.32957 5.55559 5.29592 5.625 5.22861L6.38411 4.49251C7.0992 3.79908 7.57956 2.92058 7.77559 1.97311C7.82728 1.72326 7.85312 1.59834 7.80321 1.45825C7.76397 1.34811 7.65986 1.22489 7.55622 1.16592C7.42439 1.09091 7.26889 1.09091 6.95788 1.09091H2.04212C1.73111 1.09091 1.57561 1.09091 1.44378 1.16592C1.34014 1.22489 1.23603 1.34811 1.19679 1.45825C1.14688 1.59834 1.17272 1.72326 1.22442 1.97311C1.42044 2.92058 1.9008 3.79908 2.61589 4.49251L3.375 5.22861C3.44364 5.29517 3.47796 5.32845 3.51966 5.35645C3.58344 5.39927 3.66264 5.4311 3.73896 5.44459C3.78886 5.45341 3.8377 5.45343 3.93538 5.45348L5.06249 5.454Z" fill="#D88A25" />
                            </svg>



                            <span class="font-normal text-[14px] leading-[17px] tracking-[0.08em] text-white">
                                {formattedTimer.value}
                            </span>
                        </div>

                        <span class="font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/16">
                            In Shop Till
                        </span>

                        <div class="absolute bottom-0 left-0 h-[2px] w-[35%] bg-[#F6C35A]" />
                    </div>
                </div>

                <div class="p-4">
                    <div class="flex justify-between items-end gap-3 mb-4">
                        <div class="flex-1 h-[44px] rounded-[6px] border border-white/5 bg-white/3 rounded-[4px] flex items-center justify-between px-4 cursor-pointer">
                            <div class="flex items-center gap-2">
                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5.5 10.5C8.26142 10.5 10.5 8.26142 10.5 5.5C10.5 2.73858 8.26142 0.5 5.5 0.5C2.73858 0.5 0.5 2.73858 0.5 5.5C0.5 8.26142 2.73858 10.5 5.5 10.5Z" fill="#D82570" stroke="#D82570" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M8.13163 5.49995H7.079L6.28952 7.86837L4.71057 3.13153L3.9211 5.49995H2.86847" fill="#D82570" />
                                    <path d="M8.13163 5.49995H7.079L6.28952 7.86837L4.71057 3.13153L3.9211 5.49995H2.86847" stroke="#030308" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <span class="font-medium text-[14px] leading-[17px] tracking-[0.08em] text-white">
                                    240082 ACT.
                                </span>
                                <span class="font-normal text-[10px] leading-[12px] tracking-[0.08em] text-white/48">~Balance</span>
                            </div>
                            <span class="text-white/30 text-[10px]">
                                <svg width="5" height="3" viewBox="0 0 5 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0.5 0.5L2.5 2.5L4.5 0.5" stroke="white" stroke-opacity="0.48" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>

                            </span>
                        </div>

                        <div class="flex flex-col items-end justify-center h-[44px]">
                            <div class="font-medium flex mb-2 flex-row justify-between w-full text-[10px] leading-[12px] tracking-[0.08em] text-white/48">
                                Final Price
                                <div class="w-3 h-3 rounded-full bg-white/20 text-[#17151D] flex items-center justify-center text-[8px] font-bold">i</div>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5.5 10.5C8.26142 10.5 10.5 8.26142 10.5 5.5C10.5 2.73858 8.26142 0.5 5.5 0.5C2.73858 0.5 0.5 2.73858 0.5 5.5C0.5 8.26142 2.73858 10.5 5.5 10.5Z" fill="#4CDE8E" stroke="#4CDE8E" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M8.13163 5.49995H7.079L6.28952 7.86837L4.71057 3.13153L3.9211 5.49995H2.86847" fill="#4CDE8E" />
                                    <path d="M8.13163 5.49995H7.079L6.28952 7.86837L4.71057 3.13153L3.9211 5.49995H2.86847" stroke="#030308" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>

                                <span class="font-medium text-[14px] leading-[17px] tracking-[0.08em] text-[#4CDE8E]">
                                    {finalPrice.value} ACT.
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <div class="relative w-[90px] h-[48px] rounded-[6px] bg-[#17171D] border border-white/5 flex items-center justify-between px-3 cursor-pointer">
                            <span class="text-white/40 text-xs pointer-events-none">Qty:</span>
                            <select
                                value={quantity.value}
                                onChange={(e) => quantity.value = parseInt(e.target.value)}
                                class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 10].map(n => (
                                    <option class="text-black" value={n}>{n}</option>
                                ))}
                            </select>
                            <span class="text-white font-semibold text-sm pointer-events-none">{quantity.value.toString().padStart(2, '0')}</span>
                            <span class="text-white/30 text-[10px] pointer-events-none">
                                <svg width="5" height="3" viewBox="0 0 5 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0.5 0.5L2.5 2.5L4.5 0.5" stroke="white" stroke-opacity="0.48" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </span>
                        </div>

                        <button class="flex-1 h-[48px] cursor-pointer rounded-[4px] bg-[#D82570] hover:bg-[#C92265] text-white font-bold tracking-wide transition-colors">
                            Buy Now
                        </button>

                        <button class="flex flex-row cursor-pointer justify-center items-center px-4 py-2 gap-[6px] w-[48px]  bg-white/6 rounded-[4px]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.5 7C14.43 7 16 5.43 16 3.5C16 1.57 14.43 0 12.5 0C10.57 0 9 1.57 9 3.5C9 5.43 10.57 7 12.5 7ZM11.5 3H12V2.5C12 2.224 12.224 2 12.5 2C12.776 2 13 2.224 13 2.5V3H13.5C13.776 3 14 3.224 14 3.5C14 3.776 13.776 4 13.5 4H13V4.5C13 4.776 12.776 5 12.5 5C12.224 5 12 4.776 12 4.5V4H11.5C11.224 4 11 3.776 11 3.5C11 3.224 11.224 3 11.5 3Z" fill="white" />
                                <path d="M6.5 16C7.32843 16 8 15.3284 8 14.5C8 13.6716 7.32843 13 6.5 13C5.67157 13 5 13.6716 5 14.5C5 15.3284 5.67157 16 6.5 16Z" fill="white" />
                                <path d="M11.5 16C12.3284 16 13 15.3284 13 14.5C13 13.6716 12.3284 13 11.5 13C10.6716 13 10 13.6716 10 14.5C10 15.3284 10.6716 16 11.5 16Z" fill="white" />
                                <path d="M8.051 4H3.342L3.158 3.171C3.004 2.481 2.404 2 1.697 2H0.5C0.224 2 0 2.224 0 2.5C0 2.776 0.224 3 0.5 3H1.697C1.931 3 2.131 3.16 2.181 3.389L3.837 10.827C3.992 11.517 4.594 12 5.302 12H12.746C13.412 12 14.005 11.553 14.188 10.912L15.31 6.986C14.537 7.61 13.568 8 12.5 8C10.19 8 8.303 6.244 8.051 4Z" fill="white" />
                            </svg>

                        </button>
                    </div>
                </div>
            </div>
        );
    }
});


export default defineComponent({
    name: "Shoppage",
    setup() {
        const activeTab = ref("Avatars");
        const selectedProductIndex = ref(0);

        const leftTabs = ["Bundle", "Avatars", "Frames", "Banners"];
        const rightTabs = ["Themes", "Mining Rigs", "Referrals", "Aura"];

        const products = ref([
            { id: 0, title: "Madàm Helena", category: "Avatar | Hell Squad", originalPrice: "59 USD", price: "39.99 USD", rarity: "Rare", badge: "New", badgeType: "new", activeColor: 1 },
            { id: 1, title: "Madàm Helena", category: "Avatar | Hell Squad", originalPrice: "59 USD", price: "39.99 USD", rarity: "Rare", badge: "", badgeType: "", activeColor: 2 },
            { id: 2, title: "Madàm Helena", category: "Avatar | Hell Squad", originalPrice: "59 USD", price: "39.99 USD", rarity: "Uncommon", badge: "2H 32M", badgeType: "timer", activeColor: 3 },
            { id: 3, title: "Madàm Helena", category: "Avatar | Hell Squad", originalPrice: "59 USD", price: "39.99 USD", rarity: "Rare", badge: "Exclusive", badgeType: "exclusive", activeColor: 0 }
        ]);

        const selectedProduct = computed(() => products.value[selectedProductIndex.value]);

        const updateProductColor = (index, colorId) => {
            products.value[index].activeColor = colorId;
        };

        return () => (
            <div class="min-h-screen bg-[#070716] text-white flex flex-col h-screen overflow-hidden font-sans">
                <style>{`
                    @keyframes drawBorder {
                        0% { stroke-dashoffset: 2000; }
                        100% { stroke-dashoffset: 0; }
                    }
                    @keyframes slideUpFade {
                        0% { opacity: 0; transform: translateY(40px); }
                        100% { opacity: 1; transform: translateY(0); }
                    }
                    .animate-load {
                        animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                        opacity: 0;
                    }
                    .fade-enter-active, .fade-leave-active {
                        transition: opacity 0.3s ease, transform 0.3s ease;
                    }
                    .fade-enter-from, .fade-leave-to {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                `}</style>

                <TopHeader />

                <div class="flex flex-1 overflow-hidden w-full">
                    <Sidebar />

                    <main class="flex-1 flex flex-col h-full overflow-hidden bg-[#070716]">

                        <div class="px-8 py-4 bg-[#070716] flex items-center justify-between select-none">
                            <div class="flex items-center gap-2 group relative max-w-[1500px] h-[41px] rounded pt-3 py-2 px-4 border border-[#262642] hover:border-[#3e3e68] overflow-hidden bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-500">
                                <div class="flex items-center gap-1">
                                    {leftTabs.map((tab, idx) => (
                                        <>
                                            <button
                                                key={tab}
                                                class={`text-[14px] leading-[17px] tracking-[0.08em] uppercase relative pb-1 transition-all duration-200 cursor-pointer ${activeTab.value === tab ? "text-white font-semibold" : "text-white/40 font-normal hover:text-white/70"}`}
                                                onClick={() => { activeTab.value = tab; }}
                                            >
                                                {tab}
                                                {activeTab.value === tab && (
                                                    <span class="absolute bottom-[-8px] left-0 w-full h-[2px] bg-[#9A4DFF] rounded-full shadow-[0_0_8px_#9A4DFF]"></span>
                                                )}
                                            </button>
                                            {idx < leftTabs.length - 1 && <div class="mx-4 -mt-[4px] h-5 w-px bg-white/10" />}
                                        </>
                                    ))}
                                </div>
                                <div class="mx-4 -mt-[4px] ml-14 h-5 w-px bg-white/10" />
                                <div class="flex items-center gap-1">
                                    {rightTabs.map((tab, idx) => (
                                        <>
                                            <button
                                                key={tab}
                                                class={`text-[14px] leading-[17px] tracking-[0.08em] uppercase relative pb-1 transition-all duration-200 cursor-pointer ${activeTab.value === tab ? "text-white font-semibold" : "text-white/40 font-normal hover:text-white/70"}`}
                                                onClick={() => { activeTab.value = tab; }}
                                            >
                                                {tab}
                                                {activeTab.value === tab && (
                                                    <span class="absolute bottom-[-8px] left-0 w-full h-[2px] bg-[#9A4DFF] rounded-full shadow-[0_0_8px_#9A4DFF]"></span>
                                                )}
                                            </button>
                                            {idx < rightTabs.length - 1 && <div class="mx-4 -mt-[4px] h-5 w-px bg-white/10" />}
                                        </>
                                    ))}
                                </div>
                            </div>

                            <div class="flex items-center gap-4">
                                <button class="flex items-center gap-2 bg-[#111124] hover:bg-white/5 border border-white/5 px-3.5 py-2 rounded font-['Barlow_Condensed'] text-[12px] leading-[14px] tracking-[0.08em] text-[#AEAEAE] transition-all duration-500 cursor-pointer hover:text-white">
                                    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0.5 2.57143L10.7857 2.57143M5.64286 9.42857L15.9286 9.42857" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M13.3571 5.14286C14.7773 5.14286 15.9286 3.99159 15.9286 2.57143C15.9286 1.15127 14.7773 0 13.3571 0C11.937 0 10.7857 1.15127 10.7857 2.57143C10.7857 3.99159 11.937 5.14286 13.3571 5.14286Z" fill="#9946FF" />
                                        <path d="M3.07143 12C4.49159 12 5.64286 10.8487 5.64286 9.42857C5.64286 8.00841 4.49159 6.85714 3.07143 6.85714C1.65127 6.85714 0.5 8.00841 0.5 9.42857C0.5 10.8487 1.65127 12 3.07143 12Z" fill="#9946FF" />
                                    </svg>
                                    <span>Filter</span>
                                </button>
                                <div class="flex items-center gap-1.5 text-xs">
                                    <span class="text-white/30 font-bold">Sort By:</span>
                                    <span class="text-[#BE89FF] font-light text-[12px] cursor-pointer underline flex items-center gap-1">Most Popular</span>
                                    <span class="text-[8px] text-[#9A4DFF] font-normal">&#9662;</span>
                                </div>
                            </div>
                        </div>


                        <div class="flex-1 overflow-y-auto p-6 bg-[#070716] rounded-[4px] custom-scrollbar [&::-webkit-scrollbar]:w-2 
            [&::-webkit-scrollbar-track]:bg-transparent 
            [&::-webkit-scrollbar-thumb]:bg-white/20 
            [&::-webkit-scrollbar-thumb]:rounded-full 
            hover:[&::-webkit-scrollbar-thumb]:bg-white/40">
                            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-[1600px] mx-auto items-start min-h-full">
                                {products.value.map((product, idx) => {
                                    return (
                                        <Transition name="fade" mode="out-in" key={`slot-${product.id}`}>
                                            {selectedProductIndex.value === idx ? (
                                                <div
                                                    key={`detail-${product.id}`}
                                                    class="col-span-1 row-span-5 relative min-h-[750px] shadow-2xl z-10 transition-all duration-300 w-full animate-load"
                                                    style={{ animationDelay: `${idx * 100}ms` }}
                                                >
                                                    <ProductDetail
                                                        title={product.title}
                                                        category={product.category}
                                                        collectionPoints="+2586"
                                                        itemId="#4932-V1C2B6"
                                                        heartsCount="236"
                                                        activeColorIndex={product.activeColor}
                                                        badge={product.badge}
                                                        badgeType={product.badgeType}
                                                        onUpdateColor={(colorId) => updateProductColor(idx, colorId)}
                                                    />
                                                </div>
                                            ) : (
                                                <ProductCard
                                                    key={`card-${product.id}`}
                                                    {...product}
                                                    isSelected={false}
                                                    activeColorIndex={product.activeColor}
                                                    onSelect={() => { selectedProductIndex.value = idx; }}
                                                    onUpdateColor={(colorId) => updateProductColor(idx, colorId)}
                                                    class={`animate-load ${selectedProductIndex.value !== null ? 'opacity-[0.78] transition-opacity duration-300' : 'transition-opacity duration-300'}`}
                                                    style={{ animationDelay: `${idx * 100}ms` }}
                                                />
                                            )}
                                        </Transition>
                                    );
                                })}
                            </div>
                        </div>

                        <footer class="px-8 py-2 bg-[#040412]/60 border-t border-white/5 flex items-center justify-between text-white/30 text-[9px] font-semibold select-none">
                            <span></span>
                            <div class="flex items-center gap-4">
                                <span>Shop ID: #UZIHA941</span>
                                <span>&#9203; 3h: 23m</span>
                                <span>v0.1.28</span>
                            </div>
                        </footer>
                    </main>
                </div >
            </div >
        );
    }
});