import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './try.css';

// import required modules
import { Pagination } from 'swiper/modules';
import heroImg from "../assets/hero.jpg";
export default function Try() {
    return (
        <section className="try-section">
            <Swiper
                slidesPerView={1}
                spaceBetween={20}
                pagination={{
                    clickable: true,
                }}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="card-content">
                        <img src={heroImg} className="heroimg" alt="Description" />
                        <h3>Stripe</h3>
                        <p>"Simple, seamless processing Payroll reduces the number of third parties we work with."</p>
                        <h4>Anton de Swardt</h4>
                        <div className="card-stars">⭐⭐⭐⭐⭐</div>
                    </div>
                </SwiperSlide>

            </Swiper>
        </section >
    );
}
