import React from "react";

import EmailIcon from "../images/icons/mail.png"
import PhoneIcon from "../images/icons/telephone.png"
import GpsIcon from "../images/icons/gps.png"
import ClockIcon from "../images/icons/clock.png"

function ValuesSection(props) {
    return(
        <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
            <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <span className="text-2xl">{props.emoji}</span>
                </div>
            </div>
            <h3 className="mb-2 font-semibold text-xl">
                {props.name}
            </h3>
            <p className="text-sm text-gray-600">
                {props.description}
            </p>
        </div>
    )
}

function GetInTouchSection(props) {
    return(
        <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <img src={props.source} alt={props.source}
                     className="h-7 w-7" />
            </div>
            <div>
                <h3 className="font-semibold mb-1 text-sm">
                    {props.name}
                </h3>
                <p className="text-sm text-gray-600">{props.desc1}</p>
                <p className="text-sm text-gray-600">{props.desc2}</p>
            </div>
        </div>
    )
}

const About = () => {
    return (
        <>
            <div className="container mx-auto px-4 lg:px-8 py-8">
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-2xl">
                        About TechStore
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Your trusted destination for premium electronics and cutting-edge technology
                    </p>
                </div>
                <div className="mb-12 rounded-lg border border-gray-200 bg-white p-8">
                    <h2 className="text-xl mb-4">
                        Our story
                    </h2>
                    <div className="space-y-4 text-gray-700">
                        <p>Founded in 2020, TechStore has grown to become one of the most trusted names in consumer electronics. We're passionate about bringing you the latest and greatest technology products at competitive prices.</p>
                        <p>Our mission is simple: to provide exceptional products, outstanding customer service, and a seamless shopping experience. Whether you're a tech enthusiast or just looking for reliable electronics, we're here to help you find exactly what you need.</p>
                        <p>With a carefully curated selection of premium brands and products, we ensure that every item in our catalog meets our high standards for quality and performance.</p>
                    </div>
                </div>
                <div className="mb-4">
                    <h2 className="mb-4 text-xl text-center">
                        Our Values
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <ValuesSection emoji="🎯" name="Quality First" description="We only stock products from trusted brands that meet our rigorous quality standards." />
                        <ValuesSection emoji="💯" name="Customer Satisfaction" description="Your happiness is our priority. We're committed to providing exceptional service at every step." />
                        <ValuesSection emoji="⚡" name="Fast & Reliable" description="Quick shipping, easy returns, and responsive support - we're here when you need us." />
                    </div>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-8">
                    <h2 className="mb-6 text-xl">Get in Touch</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <GetInTouchSection source={EmailIcon} name="Email Us" desc1="support@techstore.com" desc2="sales@techstore.com"/>
                        <GetInTouchSection source={PhoneIcon} name="Call Us" desc1="1-800-TECH-SHOP" desc2="(1-800-832-4746)"/>
                        <GetInTouchSection source={GpsIcon} name="Visit Us" desc1="123 Tech Street" desc2="San Francisco, CA 94105"/>
                        <GetInTouchSection source={ClockIcon} name="Business Hours" desc1="Mon-Fri: 9AM - 6PM PST" desc2="Sat-Sun: 10AM - 4PM PST"/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About;