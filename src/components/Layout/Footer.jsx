import classes from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={classes.footer}>
            <div className={`container ${classes.container}`}>
                <p>&copy; {new Date().getFullYear()} Peperoncino Lab.</p>
                <div className={classes.socials}>
                    {/* Social icons will go here */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
