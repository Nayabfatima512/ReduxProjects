
import React from 'react'

const footerLinks = [
    { name: 'Blog', href: '#' },
    { name: 'DMCA', href: '#' },
    { name: 'API', href: '#' },
    { name: 'RSS', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Browse Movies', href: '/' },
    { name: 'Requests', href: '#' },
    { name: 'Login', href: '#' },
    { name: 'Language', href: '#' },
]

function Footer() {
    return (
        <footer className="bg-[#171717] text-zinc-400 py-7 px-4">

            {/* Footer Navigation */}
            <ul className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-sm font-medium">
                <li className="text-white">
                    YTS © 2011 - 2026
                </li>

                {footerLinks.map((link, index) => (
                    <React.Fragment key={link.name}>
                        <li>-</li>
                        <li>
                            <a
                                href={link.href}
                                className="hover:text-lime-400 transition-colors"
                            >
                                {link.name}
                            </a>
                        </li>
                    </React.Fragment>
                ))}
            </ul>

            {/* Agreement */}
            <p className="text-center text-xs mt-5">
                By using this site you agree to and accept our{' '}
                <a href="#" className="text-zinc-300 hover:text-lime-400">
                    User Agreement
                </a>
                , which can be read here.
            </p>

        </footer>
    )
}

export default Footer
