import "./Contact.css"
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
function Contact(){
    return (
        <>
        <div className="contact">
        <h1>Get In Touch</h1>
        <div className="line"></div>
            <input type="text" placeholder="Your Name" />
            <input type="text" placeholder="Your Subject" />
            <input type="email" placeholder="Email Address" />
            <textarea placeholder="Your Message"></textarea>
            <button>Send Message</button>
        </div>
        <div className="icons">
                    <a href="https://in.linkedin.com/" target="blank">
                    <LinkedInIcon />
                    </a>
                    <a href="www.twitter.com" target="blank">
                        <TwitterIcon />
                    </a>
                    <a href="https://web.telegram.org/a/" target="blank">
                        <TelegramIcon />
                    </a>
                    <a href="www.instagram.com" target="blank">
                        <InstagramIcon/>
                    </a>
                    <br/>
                </div>
        </>
    )
}
export default Contact;