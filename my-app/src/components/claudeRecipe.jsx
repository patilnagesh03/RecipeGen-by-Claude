import ReactMarkdown from "react-markdown";
export default function claudeRecipe(props) {
  return (
    <>
      <div className="display-recipe">
        <section className="suggested-recipe-container">
          <h2>Chef Claude Recommends:</h2>
          <ReactMarkdown>{props.recipes}</ReactMarkdown>
        </section>
      </div>
    </>
  );
}
