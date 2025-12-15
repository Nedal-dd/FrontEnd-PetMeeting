export default function Footer() {
    return (
        <footer className="site-footer" aria-label="Site footer">
            <nav aria-label="Footer navigation">
                <ul className="footer-links">
                    <li>
                        <a href="/accessibility">Accessibility</a>
                    </li>
                    <li>
                        <a href="/imprint">Imprint</a>
                    </li>
                    <li>
                        <a href="/privacy">Privacy</a>
                    </li>
                </ul>
            </nav>
            <p className="footer-meta">© {new Date().getFullYear()} PetMeet</p>
        </footer>
    );
}