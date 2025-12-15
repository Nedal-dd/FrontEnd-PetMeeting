import "./online.css";
import { resolveAvatarSrc, DEFAULT_AVATAR_URL } from "../../utils/image";
export default function Online({ user, avatarUrl }) {


  return (
    <li className="rightbarFriend">
      <div className="rightbarProfileImgContainer">
        <img className="rightbarFriendImg" src={avatarUrl } alt=""
             onError={(e) => (e.currentTarget.src = DEFAULT_AVATAR_URL)} />
        <span className="rightbarOnline"></span>
      </div>
        <span className="rightbarUsername">{user?.username ?? "User"}</span>
    </li>
  );
}
