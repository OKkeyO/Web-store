import React from "react";
import {Link} from "react-router-dom";

import FacebookIcon from "../images/icons/facebook.png"
import TwitterIcon from "../images/icons/twitter.png"
import InstagramIcon from "../images/icons/instagram.png"
import YoutubeIcon from "../images/icons/youtube.png"

function SocialLink(props)  {
    return(
        <div className="flex gap-3">
            <Link to="/" className="flex h-9 w-9 items-center justify-center rounded-full
                                bg-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white transition-colors">
                <img src={props.source} alt={props.source}
                     className="h-4 w-4"/>
            </Link>
        </div>
    )
}

const Footer = () => {
    return (
        <>
            <footer className="w-full border-t bg-gray-50">
                <div className="container mx-auto px-4 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div>
                            <div className="flex gap-2 items-center mb-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl
                            bg-gradient-to-br from-blue-600 to-purple-600">
                                    <span className="text-2xl font-bold text-white">T</span>
                                </div>
                                <span className="hidden md:inline-block font-bold text-xl">TechStore</span>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">
                                Your trusted destination for premium electronics and tech accessories. Quality products, competitive prices, exceptional service.
                            </p>
                            <div className="flex gap-3">
                                <SocialLink source={FacebookIcon} />
                                <SocialLink source={TwitterIcon} />
                                <SocialLink source={InstagramIcon} />
                                <SocialLink source={YoutubeIcon} />
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4 text-xl">
                                Quick Links
                            </h3>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Shop All Products</Link>
                                </li>
                                <li>
                                    <Link to="/deals" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Special Deals</Link>
                                </li>
                                <li>
                                    <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        About Us</Link>
                                </li>
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Contact Support</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4 text-xl">Custom Service</h3>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Shipping Information</Link>
                                </li>
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Returns & Exchanges</Link>
                                </li>
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        FAQ</Link>
                                </li>
                                <li>
                                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                                        Track Order</Link>
                                </li>
                            </ul>
                            <div className="mt-4 text-sm">
                                <p className="text-gray-600 mb-1">Customer Support:</p>
                                <p className="font-semibold">1-800-TECH-SHOP</p>
                                <p className="text-gray-600">support@techstore.com</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4 text-xl">Newsletter</h3>
                            <p className="text-sm text-gray-600 mb-4">Subscribe to get special offers, free giveaways, and updates.</p>
                            <form className="space-y-2">
                                <input type="email" placeholder="Enter your email" className="w-full rounded-lg border border-gray-300
                                px-4 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"/>
                                <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-sm
                                text-white hover:bg-blue-700 transition-colors">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="mt-12 border-t pt-8 text-center text-sm text-gray-600">
                        <p>© 2026 TechStore. All rights reserved.</p>
                        <div className="mt-2 flex justify-center gap-4">
                            <Link to="/" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
                            <Link to="/" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
                            <Link to="/" className="hover:text-blue-600 transition-colors">Cookie Policy</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;