export default function FeedbackOverlay({ feedbackItems }) {
  return (
    <div style={{ position: "relative" }}>
      {feedbackItems.map((item, index) => (
        <div
          key={index}
          FeedbackOverlay
          style={{
            position: "absolute",
            left: item.coordinates.x,
            top: item.coordinates.y,
            width: item.coordinates.width,
            height: item.coordinates.height,
            border: "2px solid red",
          }}
          title={item.recommendation}
        />
      ))}
    </div>
  );
}
