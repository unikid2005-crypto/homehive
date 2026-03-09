export function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-white px-5 py-5 block insert-shadow-sm md:flex md:justify-between">
            <ul className="flex gap-2 text-gray-600">
                <li>&copy; {currentYear} HomeHive. All rights reserved.</li>
            </ul>
            <ul className="flex text-gray-600 list-disc gap-4">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Support</li>
            </ul>
        </footer>

    )
}