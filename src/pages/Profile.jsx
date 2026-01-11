import classes from './Profile.module.css';
import { Twitter, Instagram } from 'lucide-react';
import logo from '../assets/logo.png'; // Re-use logo if needed or use a profile pic

const Profile = () => {
    return (
        <div className={`container ${classes.page}`}>
            <div className={classes.profileCard}>
                <div className={classes.avatarContainer}>
                    <img src={logo} alt="所長" className={classes.avatar} />
                </div>

                <h1 className={classes.name}>
                    <span className={classes.role}>所長</span>
                    Massa
                </h1>

                <div className={classes.bio}>
                    <p>
                        幼少期に食べたペペロンチーノの衝撃が忘れられず、<br />
                        来る日も来る日も乳化のことを考えている狂気のパスタ愛好家。
                    </p>
                    <p>
                        「No PePe, No LIFE.」をモットーに、<br />
                        全国の美味しいペペロンチーノを探し求めて旅を続けています。
                    </p>
                </div>

                <div className={classes.criteria}>
                    <h2 className={classes.criteriaTitle}>Evaluation Criteria</h2>
                    <ul className={classes.criteriaList}>
                        <li>
                            <strong>乳化 (Emulsification)</strong>
                            <span>ソースとオイルの一体感。とろみが命。</span>
                        </li>
                        <li>
                            <strong>香り (Aroma)</strong>
                            <span>にんにくの火入れと香りの立ち方。</span>
                        </li>
                        <li>
                            <strong>塩加減 (Salinity)</strong>
                            <span>パスタの茹で汁と塩気のバランス。</span>
                        </li>
                    </ul>
                </div>

                <div className={classes.socials}>
                    <a href="#" className={classes.socialLink}><Twitter /></a>
                    <a href="#" className={classes.socialLink}><Instagram /></a>
                </div>
            </div>
        </div>
    );
};

export default Profile;
