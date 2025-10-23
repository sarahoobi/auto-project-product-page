import { useState } from "react";
import "./index.css";
import {
  House,
  ChevronLeft,
  Star,
  Search,
  Heart,
  RefreshCw,
  Menu,
  SquareCheckBig,
  ArrowLeftRight,
} from "./icon";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col sm:justify-center items-center bg-gray-50">
      <header className="w-full flex justify-center bg-black text-[#878787]">
        <div className="container flex justify-between py-3">
          <div className="flex items-center">
            <a
              href="#"
              title="language"
              className="language flex items-center group transition-colors duration-400 ease-in relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[-6px]
             after:h-3 after:w-[1px] after:bg-[#878787]"
            >
              <span className="font-light text-sm sm:text-base group-hover:text-[#ff2d37] transition-colors duration-400 ease-in">
                فارسی
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#878787"
                width="18px"
                className="group-hover:fill-[#ff2d37] transition-colors duration-400 ease-in"
              >
                <path d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.8 469.9 220.8 457.4 233.3L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.3 233.4C124.8 245.9 124.8 266.2 137.3 278.7L297.3 438.7z" />
              </svg>
            </a>
            <a
              href="#"
              title="enter"
              className="enter flex group pr-4 transition-colors duration-400 ease-in"
            >
              <span className="font-light text-sm sm:text-base group-hover:text-[#ff2d37] transition duration-400 ease-in">
                ثبت نام/ورود
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#878787"
                width="18px"
                className="group-hover:fill-[#ff2d37] transition duration-400 ease-in"
              >
                <path d="M256 160L256 224L384 224L384 160C384 124.7 355.3 96 320 96C284.7 96 256 124.7 256 160zM192 224L192 160C192 89.3 249.3 32 320 32C390.7 32 448 89.3 448 160L448 224C483.3 224 512 252.7 512 288L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 288C128 252.7 156.7 224 192 224z" />
              </svg>
            </a>
          </div>
          {/* ----------------top header icons social media----------- */}
          <div className="icons hidden sm:block items-center ">
            <a href="#" title="instagram" className="items-center pl-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#bbbbbb"
                className="w-6 h-6 inline-block border border-gray-500 p-0.5 rounded-md hover:fill-[#f7f7f7] hover:bg-[#ff2d37] hover:border-[#ff2d37] transition duration-300 ease-in"
              >
                <path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" />
              </svg>
            </a>
            <a href="#" title="linkedin" className="pl-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#bbbbbb"
                className="w-6 h-6 inline-block border border-gray-500 p-0.5 rounded-md hover:fill-[#f7f7f7] hover:bg-[#ff2d37] hover:border-[#ff2d37] transition duration-300 ease-in"
              >
                <path d="M196.3 512L103.4 512L103.4 212.9L196.3 212.9L196.3 512zM149.8 172.1C120.1 172.1 96 147.5 96 117.8C96 103.5 101.7 89.9 111.8 79.8C121.9 69.7 135.6 64 149.8 64C164 64 177.7 69.7 187.8 79.8C197.9 89.9 203.6 103.6 203.6 117.8C203.6 147.5 179.5 172.1 149.8 172.1zM543.9 512L451.2 512L451.2 366.4C451.2 331.7 450.5 287.2 402.9 287.2C354.6 287.2 347.2 324.9 347.2 363.9L347.2 512L254.4 512L254.4 212.9L343.5 212.9L343.5 253.7L344.8 253.7C357.2 230.2 387.5 205.4 432.7 205.4C526.7 205.4 544 267.3 544 347.7L544 512L543.9 512z" />
              </svg>
            </a>
            <a href="#" title="telegram">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#bbbbbb"
                className="w-6 h-6 inline-block border border-gray-500 p-0.5 rounded-md hover:fill-[#f7f7f7] hover:bg-[#ff2d37] hover:border-[#ff2d37] transition duration-300 ease-in"
              >
                <path d="M320 72C183 72 72 183 72 320C72 457 183 568 320 568C457 568 568 457 568 320C568 183 457 72 320 72zM435 240.7C431.3 279.9 415.1 375.1 406.9 419C403.4 437.6 396.6 443.8 390 444.4C375.6 445.7 364.7 434.9 350.7 425.7C328.9 411.4 316.5 402.5 295.4 388.5C270.9 372.4 286.8 363.5 300.7 349C304.4 345.2 367.8 287.5 369 282.3C369.2 281.6 369.3 279.2 367.8 277.9C366.3 276.6 364.2 277.1 362.7 277.4C360.5 277.9 325.6 300.9 258.1 346.5C248.2 353.3 239.2 356.6 231.2 356.4C222.3 356.2 205.3 351.4 192.6 347.3C177.1 342.3 164.7 339.6 165.8 331C166.4 326.5 172.5 322 184.2 317.3C256.5 285.8 304.7 265 328.8 255C397.7 226.4 412 221.4 421.3 221.2C423.4 221.2 427.9 221.7 430.9 224.1C432.9 225.8 434.1 228.2 434.4 230.8C434.9 234 435 237.3 434.8 240.6z" />
              </svg>
            </a>
            <a href="#" title="whatsapp" className="pr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#bbbbbb"
                className="w-6 h-6 inline-block border border-gray-500 p-0.5 rounded-md hover:fill-[#f7f7f7] hover:bg-[#ff2d37] hover:border-[#ff2d37] transition duration-300 ease-in"
              >
                <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z" />
              </svg>
            </a>
            <a href="#" title="twitter" className="pr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#bbbbbb"
                className="w-6 h-6 inline-block border border-gray-500 p-0.5 rounded-md hover:fill-[#f7f7f7] hover:bg-[#ff2d37] hover:border-[#ff2d37] transition duration-300 ease-in"
              >
                <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" />
              </svg>
            </a>
          </div>
        </div>
      </header>
      <section className="w-full container justify-center">
        <div className="container">
          <div className="grid grid-cols-12 py-6 items-center">
            <div className="hidden lg:flex lg:col-span-4">
              {/* ------------ shopping basket big screen------------ */}

              <a
                href="#"
                title="shoppingCard"
                className="flex border-[1.5px] relative border-gray-300 rounded-md px-2 group hover:drop-shadow-2xl hover:drop-shadow-gray-300 hover:shadow-lg hover:shadow-gray-300 z-50"
              >
                <div className="relative after:content-[''] after:absolute after:bg-gray-300 after:h-[100%] after:w-[2px] after:top-1/2 after:-translate-y-1/2 after:right-[30px] py-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    fill="#282828"
                    width="24px"
                  >
                    <path d="M320 64C326.6 64 332.9 66.7 337.4 71.5L481.4 223.5L481.9 224L560 224C577.7 224 592 238.3 592 256C592 270.5 582.4 282.7 569.2 286.7L523.1 493.9C516.6 523.2 490.6 544 460.6 544L179.3 544C149.3 544 123.3 523.2 116.8 493.9L70.8 286.7C57.6 282.8 48 270.5 48 256C48 238.3 62.3 224 80 224L158.1 224L158.6 223.5L302.6 71.5C307.1 66.7 313.4 64 320 64zM320 122.9L224.2 224L415.8 224L320 122.9zM240 328C240 314.7 229.3 304 216 304C202.7 304 192 314.7 192 328L192 440C192 453.3 202.7 464 216 464C229.3 464 240 453.3 240 440L240 328zM320 304C306.7 304 296 314.7 296 328L296 440C296 453.3 306.7 464 320 464C333.3 464 344 453.3 344 440L344 328C344 314.7 333.3 304 320 304zM448 328C448 314.7 437.3 304 424 304C410.7 304 400 314.7 400 328L400 440C400 453.3 410.7 464 424 464C437.3 464 448 453.3 448 440L448 328z" />
                  </svg>
                </div>
                <span className="text-[#282828] tracking-[0.5px] px-3 py-2">
                  سبد خرید
                </span>
                <span className="text-[#ff2d37] font-bold py-2">
                  ۲۸۸,۰۰۰ تومان
                </span>
                {/* ------------ drop down shopping basket big screen------------ */}

                <div className="hidden border-1 border-gray-300 group-hover:block w-[180%] absolute top-full right-2 translate-x-2 z-50 mt-1 py-2 bg-white">
                  <div className="flex items-center text-gray-600 justify-between pt-3 pb-4 border-b border-gray-300 px-3">
                    <a href="#" title="product01">
                      <img
                        src="./src/assets/image/selectedproduct02.jpg"
                        alt="محصول انتخابی"
                        className="w-[52px] h-[52px]"
                      />
                    </a>
                    <span className="text-sm text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in pr-2 pl-3">
                      تایر درجه یک خارجی
                    </span>
                    <span className="text-gray-500 px-2">x۱</span>
                    <span className="text-gray-500 pr-2 pl-5  ">
                      ۵۰۰,۰۰۰ تومان
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="14px"
                      fill="#b1b5bb"
                      className="hover:fill-[#ff2d37] transition duration-300 ease-in"
                    >
                      <path d="M505 122.9L517.1 135C526.5 144.4 526.5 159.6 517.1 168.9L488 198.1L441.9 152L471 122.9C480.4 113.5 495.6 113.5 504.9 122.9zM273.8 320.2L408 185.9L454.1 232L319.8 366.2C316.9 369.1 313.3 371.2 309.4 372.3L250.9 389L267.6 330.5C268.7 326.6 270.8 323 273.7 320.1zM437.1 89L239.8 286.2C231.1 294.9 224.8 305.6 221.5 317.3L192.9 417.3C190.5 425.7 192.8 434.7 199 440.9C205.2 447.1 214.2 449.4 222.6 447L322.6 418.4C334.4 415 345.1 408.7 353.7 400.1L551 202.9C579.1 174.8 579.1 129.2 551 101.1L538.9 89C510.8 60.9 465.2 60.9 437.1 89zM152 128C103.4 128 64 167.4 64 216L64 488C64 536.6 103.4 576 152 576L424 576C472.6 576 512 536.6 512 488L512 376C512 362.7 501.3 352 488 352C474.7 352 464 362.7 464 376L464 488C464 510.1 446.1 528 424 528L152 528C129.9 528 112 510.1 112 488L112 216C112 193.9 129.9 176 152 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L152 128z" />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="18px"
                      fill="#b1b5bb"
                      className="hover:fill-[#ff2d37] ml-0 mr-auto transition duration-300 ease-in"
                    >
                      <path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                    </svg>
                  </div>
                  <div className="flex items-center text-gray-600 justify-between pt-3 pb-4 border-b border-gray-300 px-3">
                    <a href="#" title="product01">
                      <img
                        src="./src/assets/image/selectedproduct01.jpg"
                        alt="محصول انتخابی"
                        className="w-[52px] h-[52px]"
                      />
                    </a>
                    <span className="text-sm text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in pr-2 pl-3">
                      جعبه فرمان اورجینال{" "}
                    </span>
                    <span className="text-gray-500 px-2">x۱</span>
                    <span className="text-gray-500 pr-2 pl-5  ">
                      ۸۰۰,۰۰۰ تومان
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="14px"
                      fill="#b1b5bb"
                      className="hover:fill-[#ff2d37] transition duration-300 ease-in"
                    >
                      <path d="M505 122.9L517.1 135C526.5 144.4 526.5 159.6 517.1 168.9L488 198.1L441.9 152L471 122.9C480.4 113.5 495.6 113.5 504.9 122.9zM273.8 320.2L408 185.9L454.1 232L319.8 366.2C316.9 369.1 313.3 371.2 309.4 372.3L250.9 389L267.6 330.5C268.7 326.6 270.8 323 273.7 320.1zM437.1 89L239.8 286.2C231.1 294.9 224.8 305.6 221.5 317.3L192.9 417.3C190.5 425.7 192.8 434.7 199 440.9C205.2 447.1 214.2 449.4 222.6 447L322.6 418.4C334.4 415 345.1 408.7 353.7 400.1L551 202.9C579.1 174.8 579.1 129.2 551 101.1L538.9 89C510.8 60.9 465.2 60.9 437.1 89zM152 128C103.4 128 64 167.4 64 216L64 488C64 536.6 103.4 576 152 576L424 576C472.6 576 512 536.6 512 488L512 376C512 362.7 501.3 352 488 352C474.7 352 464 362.7 464 376L464 488C464 510.1 446.1 528 424 528L152 528C129.9 528 112 510.1 112 488L112 216C112 193.9 129.9 176 152 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L152 128z" />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="18px"
                      fill="#b1b5bb"
                      className="hover:fill-[#ff2d37] ml-0 mr-auto transition duration-300 ease-in"
                    >
                      <path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                    </svg>
                  </div>
                  <div className="flex justify-between px-3 py-2 border-b border-gray-300">
                    <span className="font-extrabold text-[14px] text-gray-600">
                      جمع جز
                    </span>
                    <span className="text-gray-500">۱,۳۰۰،۰۰۰ تومان</span>
                  </div>
                  <div className="flex justify-between px-3 py-2 border-b border-gray-300">
                    <span className="font-extrabold text-[14px] text-gray-600">
                      تخفیف
                    </span>
                    <span className="text-gray-500">۱۰۰،۰۰۰ تومان</span>
                  </div>
                  <div className="flex justify-between px-3 py-2 border-b border-gray-300">
                    <span className="font-extrabold text-[14px] text-gray-600">
                      عوارض محیط زیست
                    </span>
                    <span className="text-gray-500">۲۰۰،۰۰۰ تومان</span>
                  </div>
                  <div className="flex justify-between px-3 py-2 border-b border-gray-300">
                    <span className="font-extrabold text-[14px] text-gray-600">
                      مالیات بر ارزش افزوده
                    </span>
                    <span className="text-gray-500">۳۰،۰۰۰ تومان</span>
                  </div>
                  <div className="flex justify-between px-3 py-2 border-b border-gray-300">
                    <span className="font-extrabold text-[14px] text-gray-600">
                      جمع کل
                    </span>
                    <span className="text-gray-500">۳۰،۰۰۰ تومان</span>
                  </div>
                  <div className="flex justify-between px-3 py-2">
                    <a
                      href="#"
                      title="viewcard"
                      className="flex text-gray-400 group"
                    >
                      <span className="text-base hover:text-[#ff2d37]">
                        مشاهده سبد
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        width="16px"
                        fill="#9ca3af"
                        className="group-hover:fill-[#ff2d37]"
                      >
                        <path d="M416.5 88L416.5 160L352.5 160C273 160 208.5 224.5 208.5 304C208.5 397.4 291.3 438.8 309.1 446.6C311.3 447.6 313.7 448 316.2 448L318.7 448C328.5 448 336.5 440 336.5 430.2C336.5 421.9 330.6 414.7 323.7 409.9C314.8 403.7 304.5 391.7 304.5 369.4C304.5 324.4 341 287.9 386 287.9L416.5 287.9L416.5 359.9C416.5 369.6 422.3 378.4 431.3 382.1C440.3 385.8 450.6 383.8 457.5 376.9L593.5 240.9C602.9 231.5 602.9 216.3 593.5 207L457.5 71C450.6 64.1 440.3 62.1 431.3 65.8C422.3 69.5 416.5 78.3 416.5 88zM144.5 160C100.3 160 64.5 195.8 64.5 240L64.5 496C64.5 540.2 100.3 576 144.5 576L400.5 576C444.7 576 480.5 540.2 480.5 496L480.5 464C480.5 446.3 466.2 432 448.5 432C430.8 432 416.5 446.3 416.5 464L416.5 496C416.5 504.8 409.3 512 400.5 512L144.5 512C135.7 512 128.5 504.8 128.5 496L128.5 240C128.5 231.2 135.7 224 144.5 224L160.5 224C178.2 224 192.5 209.7 192.5 192C192.5 174.3 178.2 160 160.5 160L144.5 160z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      title="checkout"
                      className="flex text-gray-400 group"
                    >
                      <span className="text-base hover:text-[#ff2d37]">
                        تکمیل خرید
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        width="16px"
                        fill="#9ca3af"
                        className="group-hover:fill-[#ff2d37]"
                      >
                        <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </a>
              <a
                href="#"
                title="favourite"
                className="hidden xl:block items-center border-[1.5px] border-gray-300 rounded-md p-2 xl:mr-6 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="#282828"
                  width="24px"
                  className="group-hover:fill-[#ff2d37] transition duration-300 ease-in"
                >
                  <path d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z" />
                </svg>
              </a>
            </div>
            {/* ---------- search bar big screen------------- */}
            <div className="searchForm hidden lg:flex lg:col-span-6 lg:pl-6">
              <form className="w-full mx-auto">
                <div className="flex">
                  <label
                    for="search-dropdown"
                    className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                  >
                    کلمه کلیدی خود را بنویسید{" "}
                  </label>
                  <button
                    id="dropdown-button"
                    data-dropdown-toggle="dropdown"
                    className="shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600 cursor-pointer"
                    type="button"
                  >
                    دسته بندی ها{" "}
                    <svg
                      className="w-2.5 h-2.5 ms-2.5"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 10 6"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="m1 1 4 4 4-4"
                      />
                    </svg>
                  </button>
                  <div
                    id="dropdown"
                    className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700"
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-200"
                      aria-labelledby="dropdown-button"
                    >
                      <li>
                        <button
                          type="button"
                          className="inline-flex w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          روکش و کاور
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="inline-flex w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          کابل و اتصالات
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="inline-flex w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          دوربین و عکاسی
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="inline-flex w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          چراغ قوه و چراغ
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="inline-flex w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          لوازم جانبی موبایل
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="relative w-full">
                    <input
                      type="search"
                      id="search-dropdown"
                      className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-e-lg border-s-gray-50 border-s-2 border border-gray-300 focus:ring-gray-300 focus:border-gray-300 dark:bg-gray-700 dark:border-s-gray-700  dark:border-gray-600 dark:placeholder-gray-400"
                      placeholder=" کلمه کلیدی خود را بنویسید..."
                      required
                    />
                    <button
                      type="submit"
                      className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-[#ff2d37] rounded-e-lg border border-[#ff2d37] focus:ring-4 focus:outline-none focus:ring-gray-300"
                    >
                      <svg
                        className="w-5 h-5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 20 20"
                      >
                        <path
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                        />
                      </svg>
                      <span className="sr-only">Search</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
            {/* ------------- logo ----------------- */}
            <img
              src="./src/assets/image/logo.png"
              alt="logo"
              className="w-[200px] sm:w-[252px] flex col-span-12 lg:col-span-2 h-auto mx-auto lg:ml-0 lg:mr-auto items-center py-1"
            />
          </div>
        </div>

        {/* ------------------------ menu small screen----------------- */}
        <div className="container grid grid-cols-12 bg-[#f5f5f5] lg:hidden py-2 mx-auto my-0">
          {/* ------------------------ menu categories small sceern----------------- */}

          <a className="col-span-5 flex items-center py-2">
            <span className="flex text-sm font-bold text-[#333333]">
              دسته بندی ها
              <div className="flex items-center justify-end">
                <div>
                  <button
                    type="button"
                    className="col-span-1 flex items-center mr-auto py-1"
                    data-drawer-target="drawer-navigation-categories"
                    data-drawer-show="drawer-navigation-categories"
                    aria-controls="drawer-navigation-categories"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="32px"
                      fill="#333333"
                      className="px-1"
                    >
                      <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" />
                    </svg>
                  </button>
                </div>
                <div
                  id="drawer-navigation-categories"
                  className="fixed w-64 top-0 left-0 z-40 h-screen px-4 py-6 overflow-y-auto transition-transform -translate-x-full bg-[#333333] border-b-[1px] border-gray-300"
                  tabindex="-1"
                  aria-labelledby="drawer-navigation-label"
                >
                  {/* ------- close button----- */}
                  <button
                    type="button"
                    data-drawer-hide="drawer-navigation-categories"
                    aria-controls="drawer-navigation-categories"
                    className="text-gray-400 hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 absolute top-2.5 start-2.5 inline-flex items-center justify-center cursor-pointer dark:hover:text-white"
                  >
                    <svg
                      className="w-3 h-3"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#ffffff"
                      viewBox="0 0 14 14"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                      />
                    </svg>
                  </button>
                  {/* ---------- category drawer list------- */}
                  <div className="py-4 overflow-y-auto bg-[#333333]">
                    <ul className="space-y-2 font-medium">
                      {/* ------ menu drawer list lightning------ */}
                      <li>
                        <button
                          type="button"
                          className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] cursor-pointer"
                          aria-controls="dropdown-example-category"
                          data-collapse-toggle="dropdown-example-category"
                        >
                          <span className="flex-1 ms-3 text-left hover:text-[#ff2d37] rtl:text-right">
                            روشنایی
                          </span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-4 h-4 group-hover:fill-[#333333]"
                            fill="#ffffff"
                          >
                            <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                          </svg>
                        </button>
                        <ul
                          id="dropdown-example-category"
                          className="hidden py-2 space-y-2 bg-white"
                        >
                          <ul className="p-3 text-sm">
                            {/* --------------APPAREL----------- */}
                            <li className="font-bold">
                              <h4 className="text-[#333333]">کاورها</h4>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="tabpcacc">
                                لوازم جانبی تبلت و کامپیوتر
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="ipadacc">
                                لوازم جانبی آیپد{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="ipadacc">
                                لوازم جانبی آیفون{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="tarvel">
                                کیف و لوازم سفر{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="security">
                                دزدگیر و امنیت خودرو{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="speaker">
                                سیستم صوتی و بلندگوهای خودرو{" "}
                              </a>
                            </li>
                            <li>
                              <h4 className="text-[#333333] mt-5 font-bold">
                                کابل و رابط‌ها
                              </h4>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="camera">
                                دوربین و عکاسی{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="electronics">
                                لوازم الکترونیکی{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="outdoor">
                                فضای باز و مسافرتی{" "}
                              </a>
                            </li>
                          </ul>
                          <ul className="p-3 text-sm">
                            <li className="font-bold">
                              <h4 className="text-[#333333] font-bold">
                                کمپینگ و کوهنوردی
                              </h4>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="cammping">
                                گوشی ها{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="hiking">
                                اصلاح و موزدایی{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="outdoor">
                                تجهیزات سالن و اسپا{" "}
                              </a>
                            </li>
                            <li className="font-bold">
                              <h4 className="text-[#333333] font-bold mt-5">
                                تبلت ها و گوشی های هوشمند
                              </h4>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="sport">
                                لوازم ورزشی و فضای باز{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="bath">
                                بهداشت و مراقبت بدن{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="gadget">
                                گجت‌ها و قطعات خودرو{" "}
                              </a>
                            </li>
                          </ul>
                          <ul className="p-3 text-sm">
                            <li className="font-bold">
                              <h4 className="text-[#333333] font-bold">
                                کیف و لوازم سفر
                              </h4>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="battery">
                                باتری و شارژر{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="headset">
                                هدفون و هدست{" "}
                              </a>
                            </li>
                            <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                              <a href="#" title="oudiohome">
                                لوازم صوتی خانگی{" "}
                              </a>
                            </li>
                          </ul>
                        </ul>
                      </li>
                      {/* ------ menu drawer list features------ */}
                      <li>
                        <button
                          type="button"
                          className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                          aria-controls="dropdown-features"
                          data-collapse-toggle="dropdown-features"
                        >
                          <span className="flex-1 ms-3 text-left rtl:text-right">
                            مشخصات
                          </span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-4 h-4 group-hover:fill-[#333333]"
                            fill="#ffffff"
                          >
                            <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                          </svg>
                        </button>
                        <ul
                          id="dropdown-features"
                          className="py-2 space-y-2 bg-white"
                        >
                          {/* -------- drawer menu pages list------ */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                لیست صفحات
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="categorypage1"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه دسته اول
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="categorypage2"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه دسته دوم
                              </a>{" "}
                            </li>
                          </ul>
                          {/* ------------ drawer menu product pages------ */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                {" "}
                                صفحات محصولات
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="productpage1"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه اول محصول
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="productpage2"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه دوم محصول
                              </a>{" "}
                            </li>
                          </ul>
                          {/* --------- drawer menu shopping list-------- */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                صفحات خرید
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="shoppingcardpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه سبد خرید
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="checkoutpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه صورت حساب
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="comparepage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه مقایسه محصولات
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="wishlistpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه علاقه مندی ها
                              </a>{" "}
                            </li>
                          </ul>
                          {/* --------- drawer my account pages-------- */}

                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                صفحات پروفایل شخصی
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="loginpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه ورود
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="registerpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                صفحه ثبت نام
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="myaccountpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                پروفایل شخصی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="orderhistorypage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                تاریخچه سفارشات
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="orderinfopage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                اطلاعات سفارشات
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="productsreturnpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                مرجوعی ها{" "}
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="giftcardpage"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                کارت هدیه{" "}
                              </a>{" "}
                            </li>
                          </ul>
                        </ul>
                      </li>
                      {/* ------ menu drawer list main pages------ */}
                      <li>
                        <button
                          type="button"
                          className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                          aria-controls="dropdown-pages"
                          data-collapse-toggle="dropdown-pages"
                        >
                          <span className="flex-1 ms-3 text-left rtl:text-right">
                            صفحات مهم
                          </span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-4 h-4 group-hover:fill-[#333333]"
                            fill="#ffffff"
                          >
                            <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                          </svg>
                        </button>
                        <ul
                          id="dropdown-pages"
                          className="py-2 space-y-2 bg-white px-2"
                        >
                          <li className="py-1">
                            <a
                              href="#"
                              title="faqpage"
                              className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                            >
                              سوالات متداول
                            </a>{" "}
                          </li>
                          <li className="py-1">
                            <a
                              href="#"
                              title="sitemappage"
                              className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                            >
                              نقشه سایت{" "}
                            </a>{" "}
                          </li>
                          <li className="py-1">
                            <a
                              href="#"
                              title="contactus"
                              className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                            >
                              تماس با ما
                            </a>{" "}
                          </li>
                          <li className="py-1">
                            <a
                              href="#"
                              title="bannerefectpage"
                              className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                            >
                              گالری تصاویر{" "}
                            </a>{" "}
                          </li>
                          <li className="py-1">
                            <a
                              href="#"
                              title="aboutus"
                              className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                            >
                              درباره ما
                            </a>{" "}
                          </li>
                        </ul>
                      </li>
                      {/* ------ menu drawer categories list------ */}
                      <li>
                        <button
                          type="button"
                          className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                          aria-controls="dropdown-categories"
                          data-collapse-toggle="dropdown-categories"
                        >
                          <span className="flex-1 ms-3 text-left rtl:text-right">
                            دسته بندی ها{" "}
                          </span>

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-4 h-4 group-hover:fill-[#333333]"
                            fill="#ffffff"
                          >
                            <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                          </svg>
                        </button>
                        <ul
                          id="dropdown-categories"
                          className="py-2 space-y-2 bg-white"
                        >
                          {/* -------- drawer menu sub-categories------ */}
                          <ul>
                            <li>
                              <a href="#" title="categories01">
                                <img
                                  src="./src/assets/image/categories01.jpg"
                                  alt="categories01"
                                  className="mx-auto"
                                />
                              </a>
                            </li>
                            <li>
                              <a href="#" title="categories02">
                                <img
                                  src="./src/assets/image/categories02.jpg"
                                  alt="categories02"
                                  className="mx-auto"
                                />
                              </a>
                            </li>
                            <li>
                              <a href="#" title="categories03">
                                <img
                                  src="./src/assets/image/categories03.jpg"
                                  alt="categories03"
                                  className="mx-auto"
                                />
                              </a>
                            </li>
                            <li>
                              <a href="#" title="categories04">
                                <img
                                  src="./src/assets/image/categories04.jpg"
                                  alt="categories04"
                                  className="mx-auto"
                                />
                              </a>
                            </li>
                          </ul>
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                لوازم جانبی خودرو
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="securityalarms"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                دزدگیر و سیستم‌های امنیتی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="speakers"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سیستم صوتی و بلندگوها
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="gadgets"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                گجت‌ها و قطعات یدکی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="moreaccessories"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سایر لوازم جانبی
                              </a>{" "}
                            </li>
                          </ul>
                          {/* -------- drawer menu pages sub-categories------ */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                لوازم جانبی خودرو
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="securityalarms"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                دزدگیر و سیستم‌های امنیتی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="speakers"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سیستم صوتی و بلندگوها
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="gadgets"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                گجت‌ها و قطعات یدکی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="moreaccessories"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سایر لوازم جانبی
                              </a>{" "}
                            </li>
                          </ul>

                          {/* -------- drawer menu pages sub-categories------ */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                لوازم جانبی خودرو
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="securityalarms"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                دزدگیر و سیستم‌های امنیتی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="speakers"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سیستم صوتی و بلندگوها
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="gadgets"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                گجت‌ها و قطعات یدکی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="moreaccessories"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سایر لوازم جانبی
                              </a>{" "}
                            </li>
                          </ul>

                          {/* -------- drawer menu pages sub-categories------ */}
                          <ul className="px-3 pt-2">
                            <li className="py-1">
                              <h4 className="font-bold text-base">
                                لوازم جانبی خودرو
                              </h4>
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="securityalarms"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                دزدگیر و سیستم‌های امنیتی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="speakers"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سیستم صوتی و بلندگوها
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="gadgets"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                گجت‌ها و قطعات یدکی
                              </a>{" "}
                            </li>
                            <li className="py-1">
                              <a
                                href="#"
                                title="moreaccessories"
                                className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                              >
                                سایر لوازم جانبی
                              </a>{" "}
                            </li>
                          </ul>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </span>
          </a>
          {/* ------------------------ shopping basket small screen----------------- */}

          <div className="col-span-5 flex items-center px-1 sm:px-0">
            <a
              href="#"
              title="shoppingCard"
              className="w-fit flex border-[1.5px] border-gray-300 rounded-md items-center ml-0 mr-auto px-1 sm:px-2 relative z-10 group"
            >
              <div className="relative after:content-[''] md:after:absolute md:after:bg-gray-300 after:h-[100%] after:w-[2px] after:top-1/2 after:-translate-y-1/2 after:right-[30px] py-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="#282828"
                  width="24px"
                >
                  <path d="M320 64C326.6 64 332.9 66.7 337.4 71.5L481.4 223.5L481.9 224L560 224C577.7 224 592 238.3 592 256C592 270.5 582.4 282.7 569.2 286.7L523.1 493.9C516.6 523.2 490.6 544 460.6 544L179.3 544C149.3 544 123.3 523.2 116.8 493.9L70.8 286.7C57.6 282.8 48 270.5 48 256C48 238.3 62.3 224 80 224L158.1 224L158.6 223.5L302.6 71.5C307.1 66.7 313.4 64 320 64zM320 122.9L224.2 224L415.8 224L320 122.9zM240 328C240 314.7 229.3 304 216 304C202.7 304 192 314.7 192 328L192 440C192 453.3 202.7 464 216 464C229.3 464 240 453.3 240 440L240 328zM320 304C306.7 304 296 314.7 296 328L296 440C296 453.3 306.7 464 320 464C333.3 464 344 453.3 344 440L344 328C344 314.7 333.3 304 320 304zM448 328C448 314.7 437.3 304 424 304C410.7 304 400 314.7 400 328L400 440C400 453.3 410.7 464 424 464C437.3 464 448 453.3 448 440L448 328z" />
                </svg>
              </div>
              <span className="hidden md:flex text-[#282828] tracking-[0.5px] pr-4 pl-1 py-2">
                سبد خرید
              </span>
              <span className="hidden md:flex text-[#ff2d37] font-bold py-2">
                ۲۸۸,۰۰۰ تومان
              </span>
              {/* ------------------------ dropdown shopping basket md----------------- */}
              <div className="hidden sm:w-max border-1 border-gray-300 group-hover:block absolute top-full right-auto translate-x-2 z-30 mt-1 py-2 -left-20">
                {/* ------------------------ dropdown shopping basket first product md----------------- */}

                <div className="flex items-center text-gray-600 justify-between pt-3 pb-4 border-b border-gray-300 px-2">
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/selectedproduct02.jpg"
                      alt="محصول انتخابی"
                      className="w-[52px] h-[52px]"
                    />
                  </a>
                  <span className="text-xs sm:text-sm text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in pr-2 pl-3">
                    تایر درجه یک خارجی
                  </span>
                  <span className="text-xs sm:text-base text-gray-500 px-2">
                    x۱
                  </span>
                  <span className="text-xs sm:text-base text-gray-500 pr-2 pl-5">
                    ۵۰۰,۰۰۰ تومان
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    width="14px"
                    fill="#b1b5bb"
                    className="hover:fill-[#ff2d37] transition duration-300 ease-in"
                  >
                    <path d="M505 122.9L517.1 135C526.5 144.4 526.5 159.6 517.1 168.9L488 198.1L441.9 152L471 122.9C480.4 113.5 495.6 113.5 504.9 122.9zM273.8 320.2L408 185.9L454.1 232L319.8 366.2C316.9 369.1 313.3 371.2 309.4 372.3L250.9 389L267.6 330.5C268.7 326.6 270.8 323 273.7 320.1zM437.1 89L239.8 286.2C231.1 294.9 224.8 305.6 221.5 317.3L192.9 417.3C190.5 425.7 192.8 434.7 199 440.9C205.2 447.1 214.2 449.4 222.6 447L322.6 418.4C334.4 415 345.1 408.7 353.7 400.1L551 202.9C579.1 174.8 579.1 129.2 551 101.1L538.9 89C510.8 60.9 465.2 60.9 437.1 89zM152 128C103.4 128 64 167.4 64 216L64 488C64 536.6 103.4 576 152 576L424 576C472.6 576 512 536.6 512 488L512 376C512 362.7 501.3 352 488 352C474.7 352 464 362.7 464 376L464 488C464 510.1 446.1 528 424 528L152 528C129.9 528 112 510.1 112 488L112 216C112 193.9 129.9 176 152 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L152 128z" />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    width="18px"
                    fill="#b1b5bb"
                    className="hover:fill-[#ff2d37] ml-0 mr-auto transition duration-300 ease-in"
                  >
                    <path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                  </svg>
                </div>
                {/* ------------------------ dropdown shopping basket second product md----------------- */}
                <div className="flex w-max items-center text-gray-600 justify-between pt-3 pb-4 border-b border-gray-300 px-2">
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/selectedproduct01.jpg"
                      alt="محصول انتخابی"
                      className="w-[52px] h-[52px]"
                    />
                  </a>
                  <span className="text-xs sm:text-sm text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in pr-2 pl-3">
                    جعبه فرمان اورجینال{" "}
                  </span>
                  <span className="text-xs sm:text-base text-gray-500 px-2">
                    x۱
                  </span>
                  <span className="text-xs sm:text-base text-gray-500 pr-2 pl-5">
                    ۸۰۰,۰۰۰ تومان
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    width="14px"
                    fill="#b1b5bb"
                    className="hover:fill-[#ff2d37] transition duration-300 ease-in"
                  >
                    <path d="M505 122.9L517.1 135C526.5 144.4 526.5 159.6 517.1 168.9L488 198.1L441.9 152L471 122.9C480.4 113.5 495.6 113.5 504.9 122.9zM273.8 320.2L408 185.9L454.1 232L319.8 366.2C316.9 369.1 313.3 371.2 309.4 372.3L250.9 389L267.6 330.5C268.7 326.6 270.8 323 273.7 320.1zM437.1 89L239.8 286.2C231.1 294.9 224.8 305.6 221.5 317.3L192.9 417.3C190.5 425.7 192.8 434.7 199 440.9C205.2 447.1 214.2 449.4 222.6 447L322.6 418.4C334.4 415 345.1 408.7 353.7 400.1L551 202.9C579.1 174.8 579.1 129.2 551 101.1L538.9 89C510.8 60.9 465.2 60.9 437.1 89zM152 128C103.4 128 64 167.4 64 216L64 488C64 536.6 103.4 576 152 576L424 576C472.6 576 512 536.6 512 488L512 376C512 362.7 501.3 352 488 352C474.7 352 464 362.7 464 376L464 488C464 510.1 446.1 528 424 528L152 528C129.9 528 112 510.1 112 488L112 216C112 193.9 129.9 176 152 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L152 128z" />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    width="18px"
                    fill="#b1b5bb"
                    className="hover:fill-[#ff2d37] ml-0 mr-auto transition duration-300 ease-in"
                  >
                    <path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" />
                  </svg>
                </div>
                {/* ------dropdown shopping basket details prices md--------------- */}
                <div className="flex justify-between text-sm sm:text-base px-3 py-2 border-b border-gray-300">
                  <span className="font-extrabold text-[14px] text-gray-600">
                    جمع جز
                  </span>
                  <span className="t text-gray-500">۱,۳۰۰،۰۰۰ تومان</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base px-3 py-2 border-b border-gray-300">
                  <span className="font-extrabold text-[14px] text-gray-600">
                    تخفیف
                  </span>
                  <span className="text-gray-500">۱۰۰،۰۰۰ تومان</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base px-3 py-2 border-b border-gray-300">
                  <span className="font-extrabold text-[14px] text-gray-600">
                    عوارض محیط زیست
                  </span>
                  <span className="text-gray-500">۲۰۰،۰۰۰ تومان</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base px-3 py-2 border-b border-gray-300">
                  <span className="font-extrabold text-[14px] text-gray-600">
                    مالیات بر ارزش افزوده
                  </span>
                  <span className="text-gray-500">۳۰،۰۰۰ تومان</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base px-3 py-2 border-b border-gray-300">
                  <span className="font-extrabold text-[14px] text-gray-600">
                    جمع کل
                  </span>
                  <span className="text-gray-500">۳۰،۰۰۰ تومان</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base px-3 py-2">
                  <a
                    href="#"
                    title="viewcard"
                    className="flex text-gray-400 group"
                  >
                    <span className="text-sm sm:text-base hover:text-[#ff2d37]">
                      مشاهده سبد
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="16px"
                      fill="#9ca3af"
                      className="group-hover:fill-[#ff2d37]"
                    >
                      <path d="M416.5 88L416.5 160L352.5 160C273 160 208.5 224.5 208.5 304C208.5 397.4 291.3 438.8 309.1 446.6C311.3 447.6 313.7 448 316.2 448L318.7 448C328.5 448 336.5 440 336.5 430.2C336.5 421.9 330.6 414.7 323.7 409.9C314.8 403.7 304.5 391.7 304.5 369.4C304.5 324.4 341 287.9 386 287.9L416.5 287.9L416.5 359.9C416.5 369.6 422.3 378.4 431.3 382.1C440.3 385.8 450.6 383.8 457.5 376.9L593.5 240.9C602.9 231.5 602.9 216.3 593.5 207L457.5 71C450.6 64.1 440.3 62.1 431.3 65.8C422.3 69.5 416.5 78.3 416.5 88zM144.5 160C100.3 160 64.5 195.8 64.5 240L64.5 496C64.5 540.2 100.3 576 144.5 576L400.5 576C444.7 576 480.5 540.2 480.5 496L480.5 464C480.5 446.3 466.2 432 448.5 432C430.8 432 416.5 446.3 416.5 464L416.5 496C416.5 504.8 409.3 512 400.5 512L144.5 512C135.7 512 128.5 504.8 128.5 496L128.5 240C128.5 231.2 135.7 224 144.5 224L160.5 224C178.2 224 192.5 209.7 192.5 192C192.5 174.3 178.2 160 160.5 160L144.5 160z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    title="checkout"
                    className="flex text-gray-400 group"
                  >
                    <span className="text-sm sm:text-base hover:text-[#ff2d37]">
                      تکمیل خرید
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                      width="16px"
                      fill="#9ca3af"
                      className="group-hover:fill-[#ff2d37]"
                    >
                      <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z" />
                    </svg>
                  </a>
                </div>
              </div>
            </a>
          </div>
          <a
            href="#"
            title=""
            className="w-fit col-span-1 flex items-center ml-0 mr-auto py-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              fill="#282828"
              width="24px"
            >
              <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
            </svg>
          </a>
          {/* -------- menu drawer small sceern----- */}
          <div className="flex items-center justify-end">
            <div>
              <button
                type="button"
                className="col-span-1 flex items-center mr-auto py-1"
                data-drawer-target="drawer-navigation"
                data-drawer-show="drawer-navigation"
                aria-controls="drawer-navigation"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width="32px"
                  fill="#333333"
                  className="px-1"
                >
                  <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" />
                </svg>
              </button>
            </div>
            <div
              id="drawer-navigation"
              className="fixed w-64 top-0 left-0 z-40 h-screen px-4 py-6 overflow-y-auto transition-transform -translate-x-full bg-[#333333] border-b-[1px] border-gray-300"
              tabindex="-1"
              aria-labelledby="drawer-navigation-label"
            >
              {/* ------- close button----- */}
              <button
                type="button"
                data-drawer-hide="drawer-navigation"
                aria-controls="drawer-navigation"
                className="text-gray-400 hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 absolute top-2.5 start-2.5 inline-flex items-center justify-center cursor-pointer dark:hover:text-white"
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#ffffff"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
              </button>
              {/* ---------- menu drawer list------- */}
              <div className="py-4 overflow-y-auto bg-[#333333]">
                <ul className="space-y-2 font-medium">
                  {/* ------ menu drawer list HOME------ */}
                  <li>
                    <button
                      type="button"
                      className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] cursor-pointer"
                      aria-controls="dropdown-example"
                      data-collapse-toggle="dropdown-example"
                    >
                      <span className="flex-1 ms-3 text-left hover:text-[#ff2d37] rtl:text-right">
                        خانه
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-4 h-4 group-hover:fill-[#333333]"
                        fill="#ffffff"
                      >
                        <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                      </svg>
                    </button>
                    <ul
                      id="dropdown-example"
                      className="hidden py-2 space-y-2 bg-white"
                    >
                      <li>
                        <a href="#" title="homepagedefault">
                          <img
                            src="./src/assets/image/homepagedefault.jpg"
                            alt="homepagedefault"
                            className="mx-auto"
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#" title="homepagelayout02">
                          <img
                            src="./src/assets/image/home2.jpg"
                            alt="homepagelayout02"
                            className="mx-auto"
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#" title="homepagelayout03">
                          <img
                            src="./src/assets/image/homepagelayout03.jpg"
                            alt="homepagelayout03"
                            className="mx-auto"
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#" title="homepagelayout04">
                          <img
                            src="./src/assets/image/homepagelayout4.jpg"
                            alt="homepagelayout04"
                            className="mx-auto"
                          />
                        </a>
                      </li>
                    </ul>
                  </li>
                  {/* ------ menu drawer list features------ */}
                  <li>
                    <button
                      type="button"
                      className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                      aria-controls="dropdown-features"
                      data-collapse-toggle="dropdown-features"
                    >
                      <span className="flex-1 ms-3 text-left rtl:text-right">
                        مشخصات
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-4 h-4 group-hover:fill-[#333333]"
                        fill="#ffffff"
                      >
                        <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                      </svg>
                    </button>
                    <ul
                      id="dropdown-features"
                      className="py-2 space-y-2 bg-white"
                    >
                      {/* -------- drawer menu pages list------ */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">لیست صفحات</h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="categorypage1"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دسته اول
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="categorypage2"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دسته دوم
                          </a>{" "}
                        </li>
                      </ul>
                      {/* ------------ drawer menu product pages------ */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            {" "}
                            صفحات محصولات
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="productpage1"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه اول محصول
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="productpage2"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دوم محصول
                          </a>{" "}
                        </li>
                      </ul>
                      {/* --------- drawer menu shopping list-------- */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">صفحات خرید</h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="shoppingcardpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه سبد خرید
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="checkoutpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه صورت حساب
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="comparepage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه مقایسه محصولات
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="wishlistpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه علاقه مندی ها
                          </a>{" "}
                        </li>
                      </ul>
                      {/* --------- drawer my account pages-------- */}

                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            صفحات پروفایل شخصی
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="loginpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه ورود
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="registerpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه ثبت نام
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="myaccountpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            پروفایل شخصی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="orderhistorypage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            تاریخچه سفارشات
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="orderinfopage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            اطلاعات سفارشات
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="productsreturnpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            مرجوعی ها{" "}
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="giftcardpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            کارت هدیه{" "}
                          </a>{" "}
                        </li>
                      </ul>
                    </ul>
                  </li>
                  {/* ------ menu drawer list main pages------ */}
                  <li>
                    <button
                      type="button"
                      className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                      aria-controls="dropdown-pages"
                      data-collapse-toggle="dropdown-pages"
                    >
                      <span className="flex-1 ms-3 text-left rtl:text-right">
                        صفحات مهم
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-4 h-4 group-hover:fill-[#333333]"
                        fill="#ffffff"
                      >
                        <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                      </svg>
                    </button>
                    <ul
                      id="dropdown-pages"
                      className="py-2 space-y-2 bg-white px-2"
                    >
                      <li className="py-1">
                        <a
                          href="#"
                          title="faqpage"
                          className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                        >
                          سوالات متداول
                        </a>{" "}
                      </li>
                      <li className="py-1">
                        <a
                          href="#"
                          title="sitemappage"
                          className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                        >
                          نقشه سایت{" "}
                        </a>{" "}
                      </li>
                      <li className="py-1">
                        <a
                          href="#"
                          title="contactus"
                          className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                        >
                          تماس با ما
                        </a>{" "}
                      </li>
                      <li className="py-1">
                        <a
                          href="#"
                          title="bannerefectpage"
                          className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                        >
                          گالری تصاویر{" "}
                        </a>{" "}
                      </li>
                      <li className="py-1">
                        <a
                          href="#"
                          title="aboutus"
                          className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                        >
                          درباره ما
                        </a>{" "}
                      </li>
                    </ul>
                  </li>
                  {/* ------ menu drawer categories list------ */}
                  <li>
                    <button
                      type="button"
                      className="flex items-center w-full p-2 text-base text-white transition duration-75 rounded-lg group hover:bg-white hover:text-[#333333] dark:hover:bg-gray-700 cursor-pointer"
                      aria-controls="dropdown-categories"
                      data-collapse-toggle="dropdown-categories"
                    >
                      <span className="flex-1 ms-3 text-left rtl:text-right">
                        دسته بندی ها{" "}
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-4 h-4 group-hover:fill-[#333333]"
                        fill="#ffffff"
                      >
                        <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
                      </svg>
                    </button>
                    <ul
                      id="dropdown-categories"
                      className="py-2 space-y-2 bg-white"
                    >
                      {/* -------- drawer menu sub-categories------ */}
                      <ul>
                        <li>
                          <a href="#" title="categories01">
                            <img
                              src="./src/assets/image/categories01.jpg"
                              alt="categories01"
                              className="mx-auto"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#" title="categories02">
                            <img
                              src="./src/assets/image/categories02.jpg"
                              alt="categories02"
                              className="mx-auto"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#" title="categories03">
                            <img
                              src="./src/assets/image/categories03.jpg"
                              alt="categories03"
                              className="mx-auto"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#" title="categories04">
                            <img
                              src="./src/assets/image/categories04.jpg"
                              alt="categories04"
                              className="mx-auto"
                            />
                          </a>
                        </li>
                      </ul>
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            لوازم جانبی خودرو
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                      {/* -------- drawer menu pages sub-categories------ */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            لوازم جانبی خودرو
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>

                      {/* -------- drawer menu pages sub-categories------ */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            لوازم جانبی خودرو
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>

                      {/* -------- drawer menu pages sub-categories------ */}
                      <ul className="px-3 pt-2">
                        <li className="py-1">
                          <h4 className="font-bold text-base">
                            لوازم جانبی خودرو
                          </h4>
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-1">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full container justify-center">
        <div className=" hidden lg:grid grid-cols-12 justify-between pt-10 z-0 gap-x-10">
          {/* --------- all categories right side------- */}
          <div className="lg:col-span-3">
            <div className="font-semibold group/main relative bg-gray-400 text-base-100 rounded-t-md py-3 px-7 flex justify-between cursor-pointer">
              <span>تمامی دسته بندی ها</span>
              <Menu size={20} />
              <div className="hidden w-full bg-base-100 group-hover/main:block absolute top-full z-30 right-0">
                <ul>
                  {/* --------light main----- */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      <span>روشنایی</span>
                      <ChevronLeft size={16} color="#878787" />
                    </a>
                    <div className="hidden group-hover:flex justify-between gap-x-10 drop-shadow-lg bg-white shadow-gray-400 absolute top-0 translate-x-0 right-full translate-y-0 p-5 w-[700px]">
                      <ul className="p-3 text-sm">
                        {/* --------------APPAREL----------- */}
                        <li className="font-bold ">
                          <h4 className="text-[#333333]">کاورها</h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5 font-light">
                          <a href="#" title="tabpcacc">
                            لوازم جانبی تبلت و کامپیوتر
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیپد{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیفون{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tarvel">
                            کیف و لوازم سفر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="security">
                            دزدگیر و امنیت خودرو{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="speaker">
                            سیستم صوتی و بلندگوهای خودرو{" "}
                          </a>
                        </li>
                        <li>
                          <h4 className="text-[#333333] mt-5 font-bold">
                            کابل و رابط‌ها
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="camera">
                            دوربین و عکاسی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="electronics">
                            لوازم الکترونیکی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            فضای باز و مسافرتی{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کمپینگ و کوهنوردی
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="cammping">
                            گوشی ها{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="hiking">
                            اصلاح و موزدایی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            تجهیزات سالن و اسپا{" "}
                          </a>
                        </li>
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold mt-5">
                            تبلت ها و گوشی های هوشمند
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="sport">
                            لوازم ورزشی و فضای باز{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="bath">
                            بهداشت و مراقبت بدن{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="gadget">
                            گجت‌ها و قطعات خودرو{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کیف و لوازم سفر
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="battery">
                            باتری و شارژر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="headset">
                            هدفون و هدست{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="oudiohome">
                            لوازم صوتی خانگی{" "}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  {/* --------oil. fluid main----- */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      <span>روغن مایع</span>
                    </a>
                  </li>
                  {/* --------smart devices main----- */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      <span>تجهیزات هوشمند</span>
                      <ChevronLeft size={16} color="#878787" />
                    </a>
                    <div className="hidden group-hover:flex justify-between gap-x-5 drop-shadow-lg bg-white shadow-gray-400 absolute top-0 translate-x-0 right-full translate-y-0 p-5 w-[350px]">
                      <ul className="p-3 text-sm">
                        {/* --------------smartphone----------- */}
                        <li className="font-bold">
                          <h4 className="text-[#333333]">کاورها</h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tabpcacc">
                            متن ساختگی
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            اسکنر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم اپل{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tarvel">
                            لوازم دل{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="security">
                            متن ساختگی{" "}
                          </a>
                        </li>

                        <li>
                          <h4 className="text-[#333333] mt-5 font-bold">
                            لوازم الکترونیکی{" "}
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="camera">
                            متن ساختگیی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="electronics">
                            متن ساختگی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            متن ساخگتی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            مانیتورها{" "}
                          </a>
                        </li>
                      </ul>
                      <img
                        src="./src/assets/image/vbanner1.png"
                        alt="vbanner"
                        className="w-[164px] h-[303px] pt-5 px-4"
                      />
                    </div>
                  </li>
                  {/* -------replecment part main-----------------/ */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      <span className="text-[#333333] text-sm group-hover:text-white">
                        لوازم یدکی{" "}
                      </span>
                      <ChevronLeft size={16} color="#878787" />
                    </a>
                    <div className="hidden group-hover:flex justify-between gap-x-10 drop-shadow-lg bg-white shadow-gray-400 absolute top-0 translate-x-0 right-full translate-y-0 p-5 w-[700px]">
                      <ul className="p-3 text-sm">
                        {/* --------------APPAREL----------- */}
                        <li className="font-bold ">
                          <h4 className="text-[#333333]">کاورها</h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5 font-light">
                          <a href="#" title="tabpcacc">
                            لوازم جانبی تبلت و کامپیوتر
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیپد{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیفون{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tarvel">
                            کیف و لوازم سفر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="security">
                            دزدگیر و امنیت خودرو{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="speaker">
                            سیستم صوتی و بلندگوهای خودرو{" "}
                          </a>
                        </li>
                        <li>
                          <h4 className="text-[#333333] mt-5 font-bold">
                            کابل و رابط‌ها
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="camera">
                            دوربین و عکاسی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="electronics">
                            لوازم الکترونیکی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            فضای باز و مسافرتی{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کمپینگ و کوهنوردی
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="cammping">
                            گوشی ها{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="hiking">
                            اصلاح و موزدایی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            تجهیزات سالن و اسپا{" "}
                          </a>
                        </li>
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold mt-5">
                            تبلت ها و گوشی های هوشمند
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="sport">
                            لوازم ورزشی و فضای باز{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="bath">
                            بهداشت و مراقبت بدن{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="gadget">
                            گجت‌ها و قطعات خودرو{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کیف و لوازم سفر
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="battery">
                            باتری و شارژر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="headset">
                            هدفون و هدست{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="oudiohome">
                            لوازم صوتی خانگی{" "}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  {/* -------paint art main------ */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      <span className="text-[#333333] text-sm group-hover:text-white">
                        لوازم رنگ و بدنه{" "}
                      </span>
                      <ChevronLeft size={16} color="#878787" />
                    </a>
                    {/* -------------sub menu paint art------------- */}
                    <div className="hidden group-hover:flex justify-between gap-x-5 drop-shadow-lg bg-white shadow-gray-400 absolute top-0 translate-x-0 right-full translate-y-0 p-5 w-[650px]">
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333]">کاورها</h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tabpcacc">
                            لوازم جانبی تبلت و کامپیوتر
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیپد{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="ipadacc">
                            لوازم جانبی آیفون{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="tarvel">
                            کیف و لوازم سفر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="security">
                            دزدگیر و امنیت خودرو{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="speaker">
                            سیستم صوتی و بلندگوهای خودرو{" "}
                          </a>
                        </li>
                        <li>
                          <h4 className="text-[#333333] mt-5 font-bold">
                            کابل و رابط‌ها
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="camera">
                            دوربین و عکاسی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="electronics">
                            لوازم الکترونیکی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            فضای باز و مسافرتی{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کمپینگ و کوهنوردی
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="cammping">
                            گوشی ها{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="hiking">
                            اصلاح و موزدایی{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="outdoor">
                            تجهیزات سالن و اسپا{" "}
                          </a>
                        </li>
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold mt-5">
                            تبلت ها و گوشی های هوشمند
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="sport">
                            لوازم ورزشی و فضای باز{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="bath">
                            بهداشت و مراقبت بدن{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="gadget">
                            گجت‌ها و قطعات خودرو{" "}
                          </a>
                        </li>
                      </ul>
                      <ul className="p-3 text-sm">
                        <li className="font-bold">
                          <h4 className="text-[#333333] font-bold">
                            کیف و لوازم سفر
                          </h4>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="battery">
                            باتری و شارژر{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="headset">
                            هدفون و هدست{" "}
                          </a>
                        </li>
                        <li className="text-gray-600 hover:text-[#ff2d37] transition duration-300 ease-in py-1.5">
                          <a href="#" title="oudiohome">
                            لوازم صوتی خانگی{" "}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  {/*------- part replecment main---------- */}
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a
                      href="#"
                      title="light"
                      className="flex justify-between items-center"
                    >
                      {" "}
                      <span>لوازم جانبی</span>
                    </a>
                  </li>
                  <li className="px-4 py-2 hover:bg-red-500 hover:text-base-100 text-[#333333] group border-[1px] border-b-gray-300">
                    <a href="#" title="light">
                      <span>لاستیک و تایر</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 lg:col-start-4">
            <ul className="flex relative items-center text-center bg-base-100">
              {/* -------mega menu home------------- */}
              <li className="text-[#333333] py-3 rounded-t-md px-4 font-bold ml-2 z-40 group">
                <a href="#" title="home">
                  خانه
                </a>
                <div className="hidden group-hover:flex flex-wrap drop-shadow-lg bg-base-100  max-w-full shadow-gray-400 absolute top-full right-0 z-40 px-6 py-4">
                  <a
                    href="#"
                    title="homepagedefault"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagedefault.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagedefault"
                    />
                    <span className="text-xs font-bold capitalize transotion duration-300 ease-in text-[#333333]">
                      home page - (default)
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout2"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/home2.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagedefault"
                    />
                    <span className="text-xs font-bold capitalize transotion duration-300 ease-in text-[#333333]">
                      home page - layout2
                    </span>
                  </a>
                  <a href="#" title="homepagelayout3" className="px-2 pb-4">
                    <img
                      src="./src/assets/image/homepagelayout03.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md group-hover:opacity-90"
                      alt="homepagelayout03"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout3
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout4"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagelayout4.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md group-hover:opacity-90"
                      alt="homepagelayout4"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout4
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout5"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagelayout05.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayout5"
                    />
                    <span className="text-xs font-bold capitalize g transotion duration-300 ease-in">
                      home page - layout5
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout6"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagelayout06.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayout6"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout6
                    </span>
                  </a>
                  <a href="#" title="home2" className="group px-2 pb-4">
                    <img
                      src="./src/assets/image/homepagelayout07.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayout7"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout7
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout7"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagelayout06.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayout6"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout8
                    </span>
                  </a>
                  <a
                    href="#"
                    title="homepagelayout8"
                    className="group px-2 pb-4"
                  >
                    <img
                      src="./src/assets/image/homepagelayout08.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayout8"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333] transotion duration-300 ease-in">
                      home page - layout8
                    </span>
                  </a>
                  <a href="#" title="home2" className="group px-5">
                    <img
                      src="./src/assets/image/homepagelayoutrtl.jpg"
                      className="w-[180px] h-auto py-1 border-[1px] border-[#d1d5db] rounded-md hover:opacity-90"
                      alt="homepagelayoutrtl"
                    />
                    <span className="text-xs font-bold capitalize text-[#333333]] transotion duration-300 ease-in">
                      home page - rtl
                    </span>
                  </a>
                </div>
              </li>
              {/* --------mega menu features------ */}

              <li className="py-3 rounded-t-md text-[#333333] px-4 font-bold ml-2 z-40 group hover:bg-[#ff2d37] transition duration-300 ease-in">
                <a href="#" title="features" className="group-hover:text-white">
                  مشخصات
                </a>
                <div className="hidden group-hover:flex flex-wrap drop-shadow-lg bg-white max-w-[900px] shadow-gray-400 absolute top-full right-0 z-40 px-2 py-4">
                  <ul>
                    <li className="flex">
                      {/* --------mega menu pages list------ */}
                      <ul className="px-4 xl:px-8 pt-2">
                        <li className="relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right">
                            لیست صفحات
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage1"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دسته اول
                          </a>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage2"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دسته دوم
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage3"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دسته سوم
                          </a>{" "}
                        </li>
                      </ul>
                      {/* ------------ mega menu product pages------ */}
                      <ul className="px-4 xl:px-8 pt-2">
                        <li className="relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right">
                            {" "}
                            صفحات محصولات
                          </h4>
                        </li>
                        <li className="py-1 text-sm text-right">
                          <a
                            href="#"
                            title="productpage1"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه اول محصول
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="productpage2"
                            className=" hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه دوم محصول
                          </a>{" "}
                        </li>
                      </ul>
                      {/* --------- mega menu shopping list-------- */}
                      <ul className="px-4 xl:px-8 pt-2">
                        <li className="relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right">
                            صفحات خرید
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="shoppingcardpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه سبد خرید
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="checkoutpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه صورت حساب
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="comparepage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه مقایسه محصولات
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="wishlistpage"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه علاقه مندی ها
                          </a>{" "}
                        </li>
                      </ul>
                      {/* --------- mega menu my account pages-------- */}
                      <ul className="px-4 xl:px-8 pt-2">
                        <li className=" relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right">
                            صفحات پروفایل شخصی
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="loginpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه ورود
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="registerpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            صفحه ثبت نام
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="myaccountpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            پروفایل شخصی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="orderhistorypage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            تاریخچه سفارشات
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="orderinfopage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            اطلاعات سفارشات
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="productsreturnpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            مرجوعی ها{" "}
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="giftcardpage"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            کارت هدیه{" "}
                          </a>{" "}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>
              {/* --------mega menu pages------ */}

              <li className="py-3 rounded-t-md text-[#333333] px-4 font-bold ml-2 z-40 group hover:bg-[#ff2d37]">
                <a href="#" title="pages" className="group-hover:text-white">
                  صفحات
                </a>
                <div className="hidden group-hover:flex flex-wrap drop-shadow-lg bg-white max-w-[900px] shadow-gray-400 absolute top-full right-0 z-40 px-2 py-4">
                  <ul>
                    <li className="flex">
                      {/* --------mega menu pages list------ */}
                      <ul className="px-8 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage1"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سوالات متداول
                          </a>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage2"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            نقشه سایت
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage3"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            تماس با ما
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="categorypage3"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گالری تصاویر
                          </a>{" "}
                        </li>
                      </ul>
                      <ul className="px-8 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="aboutus01"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            درباره ما ۱
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="aboutus02"
                            className=" hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            درباره ما ۲
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="aboutus3"
                            className=" hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            درباره ما ۳
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="aboutus04"
                            className=" hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            درباره ما۴
                          </a>{" "}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>
              {/* ---------- mega menu categories-------- */}
              <li className="py-3 rounded-t-md text-[#333333] px-4 font-bold ml-2 z-40 group hover:bg-[#ff2d37] transition duration-300 ease-in">
                <a
                  href="categories"
                  title="categories"
                  className="group-hover:text-white"
                >
                  دسته بندی ها
                </a>
                <div className="hidden group-hover:flex flex-wrap drop-shadow-lg bg-white max-w-[900px] shadow-gray-400 absolute top-full translate-x-0 z-40 px-2 py-4 right-0">
                  <ul>
                    <li className="flex">
                      <ul className="px-8 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="automotive"
                            className="group-hover:text-white"
                          >
                            <img
                              src="./src/assets/image/categories01.jpg"
                              alt="automotive"
                              className="w-[198px] h-[132px]"
                            />
                          </a>
                        </li>
                        <li>
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                            لوازم جانبی خودرو{" "}
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                      <ul className="px-4 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="automotive"
                            className="group-hover:text-white"
                          >
                            <img
                              src="./src/assets/image/categories02.jpg"
                              alt="automotive"
                              className="w-[198px] h-[132px]"
                            />
                          </a>
                        </li>
                        <li>
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                            لوازم جانبی خودرو{" "}
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                      <ul className="px-4 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="automotive"
                            className="group-hover:text-white"
                          >
                            <img
                              src="./src/assets/image/categories03.jpg"
                              alt="automotive"
                              className="w-[198px] h-[132px]"
                            />
                          </a>
                        </li>
                        <li>
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                            لوازم جانبی خودرو{" "}
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                      <ul className="px-4 pt-2">
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="automotive"
                            className="group-hover:text-white"
                          >
                            <img
                              src="./src/assets/image/categories04.jpg"
                              alt="automotive"
                              className="w-[198px] h-[132px]"
                            />
                          </a>
                        </li>
                        <li>
                          <h4 className="text-sm xl:text-base font-bold py-3 mb-3 text-right relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-gray-300 after:bottom-0 after:left-0">
                            لوازم جانبی خودرو{" "}
                          </h4>
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="securityalarms"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            دزدگیر و سیستم‌های امنیتی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="speakers"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سیستم صوتی و بلندگوها
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="gadgets"
                            className="text-sm hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            گجت‌ها و قطعات یدکی
                          </a>{" "}
                        </li>
                        <li className="py-2 text-sm text-right">
                          <a
                            href="#"
                            title="moreaccessories"
                            className="hover:text-[#ff2d37] transition duration-300 ease-in"
                          >
                            سایر لوازم جانبی
                          </a>{" "}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="max-w-fit py-3 rounded-t-md text-[#333333] px-5 font-bold ml-2 hover:bg-[#ff2d37] hover:text-white transition duration-300 ease-in4">
                <a href="#" title="accessories">
                  لوازم جانبی
                </a>
              </li>
              <li className="max-w-fit py-3 rounded-t-md text-[#333333] px-5 font-bold ml-2 hover:bg-[#ff2d37] hover:text-white transition duration-300 ease-in">
                <a href="#" title="blog">
                  بلاگ
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full border-b-2 border-[#ff2d37]"></div>
        {/* --------------breadcrumb------------------- */}
        <div className="container pt-4 pb-8">
          <ul class="breadcrumb flex items-center">
            <li>
              <a
                href="#"
                title="home"
                className="hover:text-[#ff2d37] transition duration-300 ease-in"
              >
                <House size={12} color="#878787" />
              </a>
            </li>
            <li className="px-2">
              <a href="#" title="left">
                <ChevronLeft size={12} color="#878787" />
              </a>
            </li>
            <li>
              <a href="#" title="tools" className="text-[#ff2d37] text-xs">
                ابزار و تجهیزات
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className="w-full container justify-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-6 xl:gap-x-7">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="border-[1px] border-gray-300 border-t-[#ff2d37] rounded-md overflow-hidden">
              {/* Header */}
              <div className="bg-[#ff2d37] text-base-100 py-3 px-7 font-semibold">
                دسته‌بندی‌ها
              </div>

              <ul className="bg-base-100 py-4">
                {/* -------- تلفن هوشمند و تبلت -------- */}
                <div className="collapse collapse-plus bg-base-100 px-4">
                  <input type="radio" name="my-accordion-3" defaultChecked />
                  <div className="collapse-title text-gray-600 text-sm font-medium border-b-[1px] border-gray-300">
                    تلفن هوشمند و تبلت
                  </div>
                  <div className="collapse-content mt-4">
                    <ul>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>ساعت های مردانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>ساعت های زنانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>ساعت های کودکانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>لوازم جانبی</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* -------- لوازم الکترونیکی -------- */}
                <div className="collapse collapse-plus bg-base-100 px-4">
                  <input type="radio" name="my-accordion-3" />
                  <div className="collapse-title text-gray-600 text-sm font-medium border-b-[1px] border-gray-300">
                    لوازم الکترونیکی
                  </div>
                  <div className="collapse-content mt-4">
                    <ul>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>دوچرخه سواری</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>دوندگی</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>شنا</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>فوتبال</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>گلف</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* -------- کفش -------- */}
                <div className="collapse collapse-plus bg-base-100 px-4">
                  <input type="radio" name="my-accordion-3" />
                  <div className="collapse-title text-gray-600 text-sm font-medium border-b-[1px] border-gray-300">
                    کفش
                  </div>
                  <div className="collapse-content mt-4">
                    <ul>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش مردانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش زنانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش های کودکانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>لوازم جانبی</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* -------- زیورآلات -------- */}
                <div className="collapse collapse-plus bg-base-100 px-4">
                  <input type="radio" name="my-accordion-3" />
                  <div className="collapse-title text-gray-600 text-sm font-medium border-b-[1px] border-gray-300">
                    زیورآلات
                  </div>
                  <div className="collapse-content mt-4">
                    <ul>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش مردانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش زنانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>کفش های کودکانه</span>
                        </a>
                      </li>
                      <li className="py-1 text-xs text-gray-500 hover:text-[#ff2d37] transition-all duration-300 ease-in hover:-translate-x-1">
                        <a href="#" className="flex items-center gap-1">
                          <ChevronLeft size={12} color="#878787" />
                          <span>لوازم جانبی</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* -------- لینک‌های ساده -------- */}
                <div className="collapse bg-base-100 px-4">
                  <input type="radio" name="my-accordion-3" />
                  <div className="collapse-title text-sm text-gray-600 hover:text-[#ff2d37] font-medium">
                    <a href="#">سلامت و زیبایی</a>
                  </div>
                </div>

                <li className="cursor-pointer text-gray-600 text-sm hover:text-[#ff2d37] transition-colors duration-300 ease-in py-3 px-8">
                  <a href="#">نوزادان و کودکان</a>
                </li>
                <li className="cursor-pointer text-gray-600 text-sm hover:text-[#ff2d37] transition-colors duration-300 ease-in py-3 px-8">
                  <a href="#">ورزش</a>
                </li>
                <li className="cursor-pointer text-gray-600 text-sm hover:text-[#ff2d37] transition-colors duration-300 ease-in py-3 px-8">
                  <a href="#" className="py-3">
                    خانه و آشپزخانه
                  </a>
                </li>
                <li className="cursor-pointer text-gray-600 text-sm hover:text-[#ff2d37] transition-colors duration-300 ease-in py-3 px-8">
                  <a href="#">خانه هوشمند</a>
                </li>
              </ul>
            </div>
            {/* ------ latest product------ */}
            <div className="border-[1px] border-gray-300 rounded-md my-6 border-t-red-600">
              <h4 className="bg-red-600 py-3 px-7 text-base-100 font-semibold">
                جدیدترین محصولات
              </h4>
              <div className="flex py-5">
                <a
                  href="#"
                  title="latestPro"
                  className="w-20 h-20 block hover:opacity-75"
                >
                  <img
                    src="./src/assets/image/bestseller01.jpg"
                    alt="lastestpro1"
                  />
                </a>
                <div className="">
                  <h6 className="text-sm text-[#333333] hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="pro1">
                      محصول شماره یک
                    </a>
                  </h6>
                  <div className="flex py-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <div className="font-bold text-sm">
                    <span className="text-red-600">۱ میلیون</span>
                    <span className="px-2 line-through text-gray-400">
                      ۲ میلیون
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex py-5">
                <a
                  href="#"
                  title="latestPro"
                  className="w-20 h-20 block hover:opacity-75"
                >
                  <img
                    src="./src/assets/image/bestseller01.jpg"
                    alt="lastestpro1"
                  />
                </a>
                <div className="">
                  <h6 className="text-sm text-[#333333] hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="pro1">
                      محصول شماره یک
                    </a>
                  </h6>
                  <div className="flex py-5">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <div className="font-bold text-sm">
                    <span className="text-red-600">۱ میلیون</span>
                    <span className="px-2 line-through text-gray-400">
                      ۲ میلیون
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex py-5">
                <a
                  href="#"
                  title="latestPro"
                  className="w-20 h-20 block hover:opacity-75"
                >
                  <img
                    src="./src/assets/image/bestseller01.jpg"
                    alt="lastestpro1"
                  />
                </a>
                <div className="">
                  <h6 className="text-sm text-[#333333] hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="pro1">
                      محصول شماره یک
                    </a>
                  </h6>
                  <div className="flex py-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <div className="font-bold text-sm">
                    <span className="text-red-600">۱ میلیون</span>
                    <span className="px-2 line-through text-gray-400">
                      ۲ میلیون
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <a href="#" title="banner" className="hidden sm:block">
              <img
                src="./src/assets/image/banner-sidebar.jpg"
                alt="banner"
                className="hover:opacity-85"
              />
            </a>
          </div>
          {/* --------- product features----------- */}
          <div className="md:col-span-8 lg:col-span-9">
            <div className="flex flex-col lg:flex lg:flex-row gap-x-10">
              {/* ------ left side picture of product----- */}
              <div>
                <a href="#" title="productMain">
                  <img
                    src="./src/assets/image/bestseller01.jpg"
                    alt="productMain"
                    className="w-full h-full md:w-[304px] md:h-[304px] border-[1px] border-gray-300 mt-10 md:mt-0"
                  />
                </a>
                <div className="hidden sm:flex mt-5 gap-x-6 md:gap-x-4 lg:gap-x-4">
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/bestseller02.jpg"
                      alt="product01"
                      className="sm:w-36 sm:h-36 md:h-16 md:w-16 border-[1px] border-gray-300"
                    />
                  </a>
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/bestseller05.jpg"
                      alt="product01"
                      className="sm:w-36 sm:h-36 md:h-16 md:w-16 border-[1px] border-gray-300"
                    />
                  </a>
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/bestseller04.jpg"
                      alt="product01"
                      className="sm:w-36 sm:h-36 md:h-16 md:w-16 border-[1px] border-gray-300"
                    />
                  </a>
                  <a href="#" title="product01">
                    <img
                      src="./src/assets/image/bestseller03.jpg"
                      alt="product01"
                      className="sm:w-36 sm:h-36 md:h-16 md:w-16 border-[1px] border-gray-300"
                    />
                  </a>
                </div>
              </div>
              {/* ------ left side product details----- */}
              <div>
                <div className="border-b-[1px] border-gray-300 pb-4 mt-8 lg:mt-0">
                  <h2 className="font-bold">لاستیک عقب ماشین</h2>
                  {/* rating product------- */}
                  <div className="flex gap-0.5 mt-2">
                    <div className="rating">
                      <input
                        type="radio"
                        name="rating-1"
                        className="w-4 h-4 mask mask-star"
                        aria-label="1 star"
                      />
                      <input
                        type="radio"
                        name="rating-1"
                        className="w-4 h-4 mask mask-star"
                        aria-label="2 star"
                      />
                      <input
                        type="radio"
                        name="rating-1"
                        className="w-4 h-4 mask mask-star"
                        aria-label="3 star"
                      />
                      <input
                        type="radio"
                        name="rating-1"
                        className="w-4 h-4 mask mask-star"
                        aria-label="4 star"
                      />
                      <input
                        type="radio"
                        name="rating-1"
                        className="w-4 h-4 mask mask-star"
                        aria-label="5 star"
                      />
                    </div>
                    <a href="#" title="addreview">
                      <span className="text-xs sm:text-base text-gray-500 hover:text-red-600 relative after:absolute after:content-[''] after:w-[2px] after:h-6 after:bg-gray-500 after:top-0 after:-left-0 pl-2 mr-10">
                        افزودن نظر
                      </span>
                    </a>
                    <a href="#" title="reviews">
                      <span className="text-xs sm:text-base text-gray-500 px-2 hover:text-red-600">
                        نظرات
                      </span>
                    </a>
                  </div>
                  <div className="flex mt-4">
                    <span className="text-red-500 font-bold text-xs sm:text-base">
                      ۴ میلیون تومان
                    </span>
                    <span className="text-xs sm:text-base text-gray-400 font-bold line-through px-1">
                      ۳ میلیون تومان
                    </span>
                    <div className="Availability inline-block font-bold ml-0 mr-auto">
                      <span className="text-gray-400 text-xs">موجودی:</span>
                      <span className="text-gray-400 text-xs px-1">
                        موجود در انبار
                      </span>
                      <SquareCheckBig className="w-4 h-4 text-primary inline-block" />
                    </div>
                  </div>
                </div>
                {/* -------prices details-------- */}
                <div className="mt-4 border-b-[1px] border-gray-300 pb-2">
                  <ul className="relative after:absolute after:w-1 after:h-full after:top-0 after:bg-red-600">
                    <li className="text-sm mr-4">
                      <span className="text-gray-500 font-bold">
                        قیمت بدون مالیات:
                      </span>
                      <span className="text-gray-500 px-1">۳ میلیون تومان</span>
                    </li>
                    <li className="text-sm mr-4 my-2">
                      <span className="text-gray-500 font-bold">
                        قیمت بر حسب امتیاز:
                      </span>
                      <span className="text-gray-500 px-1">
                        ۲ میلیون ۸۰۰ تومان
                      </span>
                    </li>
                    <li className="text-sm mr-4 my-2">
                      <span className="text-gray-500 font-bold">برند:</span>
                      <span className="text-gray-500 px-1">اپل</span>
                    </li>
                    <li className="text-sm mr-4 my-2">
                      <span className="text-gray-500 font-bold">کد محصول:</span>
                      <span className="text-gray-500 px-1">محصول ۱۵</span>
                    </li>
                    <li className="text-sm mr-4 my-2">
                      <span className="text-gray-500 font-bold">
                        {" "}
                        امتیاز خرید:
                      </span>
                      <span className="text-gray-500 px-1">۱۵</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-2">
                  <span className="font-bold text-gray-500 block mb-4">
                    انتخاب ویژگی‌ها
                  </span>
                  <span className="text-gray-500 text-sm relative mb-2 before:absolute before:w-1 before:h-1 before:rounded-full before:bg-red-500 before:-top-1 before:-right-1 px-1 block">
                    انتخاب رنگ
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="checkbox checkbox-primary bg-primary"
                  />
                  <input
                    type="checkbox"
                    defaultChecked
                    className="checkbox checkbox-secondary mx-2"
                  />
                  <span className="text-gray-500 text-sm relative mt-6 before:absolute before:w-1 before:h-1 before:rounded-full before:bg-red-500 before:-top-1 before:-right-1 px-1 block">
                    انتخاب بسته
                  </span>
                  <div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="checkbox checkbox-md mt-2"
                    />
                    <span className="text-gray-500 text-xs px-2 align-sub">
                      بسته اول: (۴۰۰ هزار تومان+){" "}
                    </span>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="checkbox checkbox-md mt-2"
                    />
                    <span className="text-gray-500 text-xs px-2 align-sub">
                      بسته دوم: (۴۰۰ هزار تومان+){" "}
                    </span>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="checkbox checkbox-md mt-2"
                    />
                    <span className="text-gray-500 text-xs px-2 align-sub">
                      بسته سوم: (۴۰۰ هزار تومان+){" "}
                    </span>
                  </div>
                  <div className="mb-10">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="checkbox checkbox-md mt-2"
                    />
                    <span className="text-gray-500 text-xs px-2 align-sub">
                      بسته چهارم: (۴۰۰ هزار تومان+){" "}
                    </span>
                  </div>
                  <div className="flex mt-4 items-center">
                    <a
                      href="#"
                      title="addCard"
                      className="bg-red-500 text-base-100 font-bold px-2 py-3 hover:bg-gray-700"
                    >
                      افزودن به سبد خرید
                    </a>
                    <a
                      href="#"
                      title="favourite"
                      className="border-[1px] border-gray-3 mx-2 p-3 hover:border-red-600"
                    >
                      <Heart
                        size={23}
                        className="text-gray-5  00 fill-current hover:text-red-600"
                        fill="currentColor"
                      />
                    </a>
                    <a
                      href="#"
                      title="favourite"
                      className="border-[1px] border-gray-3 mx-2 p-3 hover:border-red-600"
                    >
                      <ArrowLeftRight
                        size={23}
                        className="text-gray-500 fill-current hover:text-red-600"
                        fill="currentColor"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* taps----- */}
            {/* name of each tab group should be unique */}
            <div className="tabs tabs-box mt-10">
              <input
                type="radio"
                name="my_tabs_6"
                className="tab font-bold text-gray-500"
                aria-label="توضیحات"
                defaultChecked
              />
              <div className="tab-content bg-base-100 border-base-300 p-6 text-gray-500 px-6">
                <p className="pb-5">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                  با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                  تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای
                  کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و
                  آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم
                  افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد. لورم ایپسوم متن
                  ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از
                  طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون
                  و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
                  و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
                  کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان
                  جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را
                  برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو
                  در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام
                  و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان
                  رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی
                  سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار
                  گیرد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                  چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه
                  روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط
                  فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود
                  ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته
                  حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با
                  نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد. ویژگی های محصول لورم
                  ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                  استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                  تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای
                  کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و
                  آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم
                  افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد.
                </p>
                <span>ویژگی های محصول</span>
                <p className="pt-2">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                  با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                  تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای
                  کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و
                  آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم
                  افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد.
                </p>{" "}
              </div>

              <input
                type="radio"
                name="my_tabs_6"
                className="tab font-bold text-gray-500"
                aria-label="نظرات مشتریان"
              />
              <div className="tab-content bg-base-100 border-base-300 p-6">
                <div className="border-2 border-gray-300 ">
                  <div className="reviewTop bg-base-200 text-gray-500 flex justify-between border-b-[1px] border-b-gray-300 px-2">
                    <span className="font-bold">مشتری شماره۱</span>
                    <div className="border-[1px] bg-gray-300"></div>
                    <span>۲۹/۰۷/۱۴۰۴</span>
                  </div>
                  <p className="text-gray-500 px-2 pt-2">
                    بهترین محصولی بود که تهیه کردم
                  </p>
                  <div className="flex my-2 px-2">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star size={12} className="text-gray-400" />
                  </div>
                </div>
                {/* write your review--------- */}
                <div className="mt-4 mb-2">
                  <span className="text-gray-500 font-bold">افزودن نظر</span>
                  <fieldset className="fieldset w-100%">
                    <input
                      type="text"
                      className="input w-full"
                      placeholder="اسم خود را وارد کنید"
                    />
                  </fieldset>
                  <textarea
                    className="textarea w-full my-2"
                    placeholder="نظر خود را بنویسید"
                  ></textarea>
                  <span className="text-gray-500 font-bold pl-2">
                    میزان رضایت:{" "}
                  </span>
                  <span className="pl-1">بد </span>
                  <input
                    type="radio"
                    name="radio-4"
                    className="radio radio-primary"
                    defaultChecked
                  />
                  <input
                    type="radio"
                    name="radio-4"
                    className="radio radio-primary mx-1"
                  />
                  <input
                    type="radio"
                    name="radio-4"
                    className="radio radio-primary mx-1"
                    defaultChecked
                  />
                  <input
                    type="radio"
                    name="radio-4"
                    className="radio radio-primary mx-1"
                  />
                  <input
                    type="radio"
                    name="radio-4"
                    className="radio radio-primary"
                    defaultChecked
                  />
                  <span className="pr-1">عالی</span>
                </div>
                <button className="bg-gray-500 font-bold text-base-100 px-4 py-2 mt-2 cursor-pointer hover:bg-red-600">
                  ادامه
                </button>
              </div>

              <input
                type="radio"
                name="my_tabs_6"
                className="tab font-bold text-gray-500"
                aria-label="دیگر مشخصات"
              />
              <div className="tab-content bg-base-100 border-base-300 text-gray-500 p-6">
                <h5 className=" font-bold">
                  اطلاعات بیشتر درباره محصولات رو مطالعه بفرمایید
                </h5>
                <p className="mt-2">
                  و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                  تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای
                  کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و
                  آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم
                  افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد. لورم ایپسوم متن
                  ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از
                  طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون
                  و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
                  و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد،
                  کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان
                  جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را
                  برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو
                  در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام
                  و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان
                  رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی
                  سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار
                  گیرد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                  چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه
                  روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط
                  فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود
                  ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته
                  حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با
                  نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
                  حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای
                  موجود طراحی اساسا مورد استفاده قرار گیرد. ویژگی های محصول لورم
                  ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
                  استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                  تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای
                  کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و
                  آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم
                  افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص
                  طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
                  صورت می توان امید داشت که تمام و دشواری موجود در ارائه
                  راهکارها، و شرایط سخت{" "}
                </p>
              </div>
            </div>
            {/* related product---------------------- */}
            <div>
              <h4 className="font-bold text-gray-600 text-lg mt-10">
                محصولات مشابه
              </h4>
              <div className="grid sm:grid-cols-12 mt-8 gap-y-4 sm:gap-y-0 sm:gap-x-4">
                <div className="bg-white border-gray-300 border-[1px] rounded-md sm:col-span-6 md:col-span-4 lg:col-span-3 text-center py-2 group h-[310px]">
                  <div className="relative group w-40 h-40 cursor-pointer overflow-hidden border-b-[1px] border-gray-300 mx-auto">
                    <a href="#" title="cat-imag01">
                      <img
                        src="./src/assets/image/catepage01.jpg"
                        alt="img-cate01"
                        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                      />
                    </a>
                    <a href="#" title="cat-image02">
                      <img
                        src="./src/assets/image/catepagehover01.jpg"
                        alt="img-cate02"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <a
                        href="#"
                        title="search"
                        className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                          <Search size={20} className="text-white" />
                        </div>
                      </a>
                    </a>
                  </div>
                  <div className="hidden bg-[#000000] w-full group-hover:flex justify-between">
                    <a
                      href="#"
                      title="favorite"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <Heart
                        size={16}
                        className="text-base-100 fill-current"
                        fill="currentColor"
                      />
                    </a>
                    <a
                      href="#"
                      title="shopcard"
                      className="text-xs text-base-100 hover:bg-red-600 py-2 px-2"
                    >
                      افزودن به سبد خرید
                    </a>
                    <a
                      href="#"
                      title="refresh"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <RefreshCw size={16} className="text-base-100" />
                    </a>
                  </div>
                  <h5 className="text-[#333333] my-3 hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="cate01">
                      چرخ دنده
                    </a>
                  </h5>
                  <div className="flex justify-center pb-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <span className="text-sm font-semibold">۵ میلیون تومان</span>
                </div>
                <div className="bg-white border-gray-300 border-[1px] rounded-md sm:col-span-6 md:col-span-4 lg:col-span-3 text-center py-2 group h-[310px]">
                  <div className="relative group w-40 h-40 cursor-pointer overflow-hidden border-b-[1px] border-gray-300 mx-auto">
                    <a href="#" title="cat-imag01">
                      <img
                        src="./src/assets/image/catepage01.jpg"
                        alt="img-cate01"
                        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                      />
                    </a>
                    <a href="#" title="cat-image02">
                      <img
                        src="./src/assets/image/catepagehover01.jpg"
                        alt="img-cate02"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <a
                        href="#"
                        title="search"
                        className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                          <Search size={20} className="text-white" />
                        </div>
                      </a>
                    </a>
                  </div>
                  <div className="hidden bg-[#000000] w-full group-hover:flex justify-between">
                    <a
                      href="#"
                      title="favorite"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <Heart
                        size={16}
                        className="text-base-100 fill-current"
                        fill="currentColor"
                      />
                    </a>
                    <a
                      href="#"
                      title="shopcard"
                      className="text-xs text-base-100 hover:bg-red-600 py-2 px-2"
                    >
                      افزودن به سبد خرید
                    </a>
                    <a
                      href="#"
                      title="refresh"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <RefreshCw size={16} className="text-base-100" />
                    </a>
                  </div>
                  <h5 className="text-[#333333] my-3 hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="cate01">
                      چرخ دنده
                    </a>
                  </h5>
                  <div className="flex justify-center pb-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <span className="text-sm font-semibold">۵ میلیون تومان</span>
                </div>
                <div className="bg-white border-gray-300 border-[1px] rounded-md sm:col-span-6 md:col-span-4 lg:col-span-3 text-center py-2 group h-[310px]">
                  <div className="relative group w-40 h-40 cursor-pointer overflow-hidden border-b-[1px] border-gray-300 mx-auto">
                    <a href="#" title="cat-imag01">
                      <img
                        src="./src/assets/image/catepage01.jpg"
                        alt="img-cate01"
                        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                      />
                    </a>
                    <a href="#" title="cat-image02">
                      <img
                        src="./src/assets/image/catepagehover01.jpg"
                        alt="img-cate02"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <a
                        href="#"
                        title="search"
                        className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                          <Search size={20} className="text-white" />
                        </div>
                      </a>
                    </a>
                  </div>
                  <div className="hidden bg-[#000000] w-full group-hover:flex justify-between">
                    <a
                      href="#"
                      title="favorite"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <Heart
                        size={16}
                        className="text-base-100 fill-current"
                        fill="currentColor"
                      />
                    </a>
                    <a
                      href="#"
                      title="shopcard"
                      className="text-xs text-base-100 hover:bg-red-600 py-2 px-2"
                    >
                      افزودن به سبد خرید
                    </a>
                    <a
                      href="#"
                      title="refresh"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <RefreshCw size={16} className="text-base-100" />
                    </a>
                  </div>
                  <h5 className="text-[#333333] my-3 hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="cate01">
                      چرخ دنده
                    </a>
                  </h5>
                  <div className="flex justify-center pb-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <span className="text-sm font-semibold">۵ میلیون تومان</span>
                </div>
                <div className="bg-white border-gray-300 border-[1px] rounded-md sm:col-span-6 md:col-span-4 lg:col-span-3 text-center py-2 group h-[310px]">
                  <div className="relative group w-40 h-40 cursor-pointer overflow-hidden border-b-[1px] border-gray-300 mx-auto">
                    <a href="#" title="cat-imag01">
                      <img
                        src="./src/assets/image/catepage01.jpg"
                        alt="img-cate01"
                        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                      />
                    </a>
                    <a href="#" title="cat-image02">
                      <img
                        src="./src/assets/image/catepagehover01.jpg"
                        alt="img-cate02"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <a
                        href="#"
                        title="search"
                        className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                          <Search size={20} className="text-white" />
                        </div>
                      </a>
                    </a>
                  </div>
                  <div className="hidden bg-[#000000] w-full group-hover:flex justify-between">
                    <a
                      href="#"
                      title="favorite"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <Heart
                        size={16}
                        className="text-base-100 fill-current"
                        fill="currentColor"
                      />
                    </a>
                    <a
                      href="#"
                      title="shopcard"
                      className="text-xs text-base-100 hover:bg-red-600 py-2 px-2"
                    >
                      افزودن به سبد خرید
                    </a>
                    <a
                      href="#"
                      title="refresh"
                      className="py-2 px-3 hover:bg-red-600"
                    >
                      <RefreshCw size={16} className="text-base-100" />
                    </a>
                  </div>
                  <h5 className="text-[#333333] my-3 hover:text-red-600 transition duration-300 ease-in">
                    <a href="#" title="cate01">
                      چرخ دنده
                    </a>
                  </h5>
                  <div className="flex justify-center pb-3">
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-warning fill-current"
                      fill="currentColor"
                    />
                    <Star
                      size={12}
                      className="text-gray-300 fill-current"
                      fill="currentColor"
                    />
                  </div>
                  <span className="text-sm font-semibold">۵ میلیون تومان</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* related products----------------------- */}

      <section className="w-full flex justify-center bg-gray-100 mt-14">
        <div className="container">
          <div className="grid grid-cols-12 my-8">
            {/* -------free delivery ---------- */}
            <div className="flex col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-gray-300 rounded-full flex justify-center items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                  fill="#ff2d37"
                >
                  <path d="M147 170.7L117.2 256L240.1 256L240.1 160L162.2 160C155.4 160 149.3 164.3 147.1 170.7zM48.6 257.9L86.5 149.6C97.8 117.5 128.1 96 162.1 96L360 96C385.2 96 408.9 107.9 424 128L520.2 256.3C587.1 260.5 640 316.1 640 384L640 400C640 435.3 611.3 464 576 464L559.6 464C555.6 508.9 517.9 544 472 544C426.1 544 388.4 508.9 384.4 464L239.7 464C235.7 508.9 198 544 152.1 544C106.2 544 68.5 508.9 64.5 464L64.1 464C28.8 464 .1 435.3 .1 400L.1 320C.1 289.9 20.8 264.7 48.7 257.9zM440 256L372.8 166.4C369.8 162.4 365 160 360 160L288 160L288 256L440 256zM152 496C174.1 496 192 478.1 192 456C192 433.9 174.1 416 152 416C129.9 416 112 433.9 112 456C112 478.1 129.9 496 152 496zM512 456C512 433.9 494.1 416 472 416C449.9 416 432 433.9 432 456C432 478.1 449.9 496 472 496C494.1 496 512 478.1 512 456z" />
                </svg>
              </div>
              <div className="px-4 py-2 flex flex-col">
                <span className="text-[#333333] text-sm font-bold">
                  ارسال رایگان
                </span>
                <span className="text-gray-500 text-sm pt-2">
                  خرید های بالاتر از ۵ میلیون{" "}
                </span>
              </div>
            </div>
            {/* -------return days---------- */}
            <div className="flex col-span-12 sm:col-span-6 lg:col-span-3 mt-4 sm:mt-0 lg:mx-auto">
              <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-gray-300 rounded-full flex justify-center items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="#ff2d37"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                >
                  <path d="M320 128C263.2 128 212.1 152.7 176.9 192L224 192C241.7 192 256 206.3 256 224C256 241.7 241.7 256 224 256L96 256C78.3 256 64 241.7 64 224L64 96C64 78.3 78.3 64 96 64C113.7 64 128 78.3 128 96L128 150.7C174.9 97.6 243.5 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C233 576 156.1 532.6 109.9 466.3C99.8 451.8 103.3 431.9 117.8 421.7C132.3 411.5 152.2 415.1 162.4 429.6C197.2 479.4 254.8 511.9 320 511.9C426 511.9 512 425.9 512 319.9C512 213.9 426 128 320 128z" />
                </svg>
              </div>
              <div className="px-4 py-2 flex flex-col">
                <span className="text-[#333333] text-sm font-bold">
                  مرجوعی ۳۰ روزه{" "}
                </span>
                <span className="text-gray-500 text-sm pt-2">
                  ۳۰ روز برای بازگشت محصول{" "}
                </span>
              </div>
            </div>
            {/* -------safe shopping---------- */}
            <div className="flex col-span-12 sm:col-span-6 lg:col-span-3 mt-4 lg:mt-0 lg:mx-auto">
              <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-gray-300 rounded-full flex justify-center items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                  fill="#ff2d37"
                >
                  <path d="M333.4 66.9C329.2 65 324.7 64 320 64C315.3 64 310.8 65 306.6 66.9L118.3 146.8C96.3 156.1 79.9 177.8 80 204C80.5 303.2 121.3 484.7 293.6 567.2C310.3 575.2 329.7 575.2 346.4 567.2C518.8 484.7 559.6 303.2 560 204C560.1 177.8 543.7 156.1 521.7 146.8L333.4 66.9zM313.6 247.5L320 256L326.4 247.5C337.5 232.7 354.9 224 373.3 224C405.7 224 432 250.3 432 282.7L432 288C432 337.1 366.2 386.1 335.5 406.3C326 412.5 314 412.5 304.6 406.3C273.9 386.1 208.1 337 208.1 288L208.1 282.7C208.1 250.3 234.4 224 266.8 224C285.3 224 302.7 232.7 313.7 247.5z" />
                </svg>
              </div>
              <div className="px-4 py-2 flex flex-col">
                <span className="text-[#333333] text-sm font-bold">
                  خرید امن{" "}
                </span>
                <span className="text-gray-500 text-sm pt-2">
                  پرداخت ۱۰۰٪ امن{" "}
                </span>
              </div>
            </div>
            {/* -------online support---------- */}
            <div className="flex col-span-12 sm:col-span-6 lg:col-span-3 mt-4 lg:mt-0 lg:ml-0 lg:mr-auto">
              <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-gray-300 rounded-full flex justify-center items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                  fill="#ff2d37"
                >
                  <path d="M333.4 66.9C329.2 65 324.7 64 320 64C315.3 64 310.8 65 306.6 66.9L118.3 146.8C96.3 156.1 79.9 177.8 80 204C80.5 303.2 121.3 484.7 293.6 567.2C310.3 575.2 329.7 575.2 346.4 567.2C518.8 484.7 559.6 303.2 560 204C560.1 177.8 543.7 156.1 521.7 146.8L333.4 66.9zM313.6 247.5L320 256L326.4 247.5C337.5 232.7 354.9 224 373.3 224C405.7 224 432 250.3 432 282.7L432 288C432 337.1 366.2 386.1 335.5 406.3C326 412.5 314 412.5 304.6 406.3C273.9 386.1 208.1 337 208.1 288L208.1 282.7C208.1 250.3 234.4 224 266.8 224C285.3 224 302.7 232.7 313.7 247.5z" />
                </svg>
              </div>
              {/* ---------- online support------ */}
              <div className="px-4 py-2 flex flex-col">
                <span className="text-[#333333] text-sm font-bold">
                  پشتیبانی آنلاین{" "}
                </span>
                <span className="text-gray-500 text-sm pt-2">
                  پشتیبانی ۲۴ ساعته آنلاین{" "}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="w-full flex justify-center  mt-14">
        <div className="container">
          <div className="flex flex-wrap justify-between">
            <ul className="text-gray-900 py-14 pl-4">
              {/* conract us--------- */}
              <li className="pb-5">
                <h6 className="font-bold lg:text-lg text-[#333333]">
                  تماس با ما
                </h6>
              </li>
              <li className="flex py-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="#ff2d37"
                  className="w-6 h-6"
                >
                  <path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
                </svg>
                <span className="px-2 font-light text-gray-500">
                  {" "}
                  تهران، میدان صادقیه، ساختمان الماس، واحد۶
                </span>
              </li>
              <li className="py-4">
                <a href="#" title="phonenumber" className="flex">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    fill="#ff2d37"
                    className="w-6 h-6"
                  >
                    <path d="M415.8 89C423.6 70.2 444.2 60.1 463.9 65.5L469.4 67C534 84.6 589.2 147.2 573.1 223.4C536 398.4 398.3 536.1 223.3 573.2C147 589.4 84.5 534.1 66.9 469.5L65.4 464C60 444.3 70.1 423.7 88.9 415.9L186.2 375.4C202.7 368.5 221.8 373.3 233.2 387.2L271.8 434.4C342.1 399.5 398.6 341.1 431.1 269.5L387 233.4C373.1 222.1 368.4 203 375.2 186.4L415.8 89z" />
                  </svg>
                  <span className="px-2 font-light text-gray-500">
                    888 9344 6000 - 888 1234 6789
                  </span>
                </a>
              </li>
              <li className="py-4">
                <a href="#" title="phonenumber" className="flex">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    fill="#ff2d37"
                    className="w-6 h-6"
                  >
                    <path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z" />
                  </svg>
                  <span className="px-2 font-light text-gray-500">
                    contact@opencartworks.com
                  </span>
                </a>
              </li>
              <li className="py-4 flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  fill="#ff2d37"
                  className="w-6 h-6"
                >
                  <path d="M320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
                </svg>
                <span className="px-2 font-light text-gray-400">
                  از شنبه تا پنج شنبه ساعت ۸ تا ۱۶:۰۰
                </span>
              </li>
            </ul>
            {/* ------ information----- */}
            <ul className="text-base-100 py-14 px-4">
              <li className="pb-5">
                <h6 className="font-bold lg:text-lg text-[#333333]">اطلاعات</h6>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">درباره ما</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">سوالات متداول</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">وارانتی و سرویس</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">پشتیبانی۲۴ ساعته</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">ثبت محصول</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="aboutus"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">پشتیبانی محصول</span>
                </a>
              </li>
            </ul>
            {/* -----------my account---- */}
            <ul className="py-14 px-4">
              <li className="pb-5">
                <h6 className="font-bold lg:text-lg text-[#333333]">
                  حساب شخصی
                </h6>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="brands"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">برندها</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="giftcard"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">کارت هدیه</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="affilitis"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">همکاران تجاری</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="customlink"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">لینک اختصاصی</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="faqs"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">سوالات متداول</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="special"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">پیشنهادات ویژه</span>
                </a>
              </li>
            </ul>
            {/* ----------- categories ---- */}
            <ul className="text-[#333333] py-14 pr-4">
              <li className="pb-5">
                <h6 className="font-bold lg:text-lg">دسته بندی ها</h6>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="brands"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">روشنایی</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="giftcard"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">لوازم الکترونیکی</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="affilitis"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">هوشمند سازی</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="customlink"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">لینک اختصاصی</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="faqs"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">باشگاه مشتریان</span>
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#"
                  title="special"
                  className="text-gray-500 hover:text-[#ff2d37] transition duration-300 ease-in group flex items-center"
                >
                  <span className="font-light">خدمات مشتریان</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
