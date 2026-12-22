function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <p>
                    &copy; {new Date().getFullYear()} RecipeHub.
                    All rights reserved.
                </p>

                <p>
                    All your favorite flavors in one place.
                </p>
            </div>
        </footer>
    );
}

export default Footer;