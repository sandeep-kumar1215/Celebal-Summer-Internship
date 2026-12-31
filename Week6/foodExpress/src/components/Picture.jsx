// A picture made of an emoji on a soft colour, so no image has to be loaded.
const Picture = ({ emoji, colour = "#ffedd5", label, className = "" }) => (
  <div
    role="img"
    aria-label={label}
    className={"flex items-center justify-center select-none " + className}
    style={{ backgroundColor: colour }}
  >
    <span aria-hidden="true">{emoji}</span>
  </div>
);

export default Picture;
