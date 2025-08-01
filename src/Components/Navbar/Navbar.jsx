import './navbar.css'

export default function Navbar() {
    return (
        <>
            <nav className="w-full flex justify-between px-5 py-3 mt-5 text-white rounded-2xl glassmorphism">
                <h1 className="font-bold">UnSeen.id</h1>
                <div className="nav-links flex gap-5">
                    <a href="">Home</a>
                    <a href="">About</a>
                    <a href="">Explore</a>
                </div>
            </nav>
        </>
    )
}