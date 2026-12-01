import "../../styles/LevelBadge.css";

function LevelBadge({ level }) {
  return (
    <span className={`level-badge level-badge--${level.toLowerCase()}`}>
      {level}
    </span>
  );
}

export default LevelBadge;