import "./Content.css";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import { useNavigate } from "react-router-dom";

function Content() {
    const navigate = useNavigate();
    return (
        <div className="container">
            <div className="content">
                <div className="t1">
                     Hello!
                </div>
                <div className="t2">
                    I'm <span>Arun Prakash</span>
                </div>
                <div className="t3">
                    Computer Science Engineer. I design and build digital products that people love to use — fast, clean, and accessible.
                </div>
                <div className="btns">
                    <button onClick={() => navigate("/works")}>View My Work</button>
                    <button className="btn" onClick={() => navigate("/contact")}>Get in Touch</button>
                </div>
                <div className="icn">
                    <a href="https://www.linkedin.com/in/arun-prakash-79217a375?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="blank">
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
                </div>
            </div>
            <div className="icon">
                <img src="profile.jpg"/>
            </div>
        </div>
    )
}
export default Content;