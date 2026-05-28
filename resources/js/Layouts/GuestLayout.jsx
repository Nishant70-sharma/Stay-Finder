import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children, title, subtitle }) {
    return (
        <div className="flex min-h-screen bg-white">
            {/* Left side - Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-indigo-900">
                <img 
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
                    alt="Property" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-indigo-900/40 mix-blend-multiply" />
                <div className="absolute inset-0 flex flex-col justify-center p-12 text-white z-10">
                    <Link href="/">
                        <span className="text-4xl font-extrabold tracking-tight mb-8 block">StayFinder</span>
                    </Link>
                    <h2 className="text-4xl font-bold mb-6">Find your next home away from home.</h2>
                    <p className="text-xl text-indigo-100 max-w-lg">
                        Discover premium PGs, hostels, and hotels that fit your lifestyle and budget.
                    </p>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 sm:px-12 lg:px-24 py-12">
                <div className="w-full max-w-md mx-auto">
                    <div className="mb-10 lg:hidden text-center">
                        <Link href="/">
                            <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                StayFinder
                            </span>
                        </Link>
                    </div>

                    {(title || subtitle) && (
                        <div className="mb-8 text-center lg:text-left">
                            {title && <h1 className="text-3xl font-bold text-gray-900">{title}</h1>}
                            {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
                        </div>
                    )}
                    
                    <div className="bg-white">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
