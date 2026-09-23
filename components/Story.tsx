import SectionHeader from "./SectionHeader";

export default function Story() {
  return (
    <section
      className="story-section"
      id="story"
    >
      <SectionHeader
        number="04"
        eyebrow="A DIFFERENT CHAPTER"
        title="The path wasn't exactly linear."
      />

      <div className="story-content">

        <div className="story-marker">
          2025
        </div>

        <div>
          <p>
            I once stepped away from software to
            pursue something very different.
          </p>

          <p>
            I cleared the{" "}
            <strong>
              Air Force Common Admission Test
              (AFCAT)
            </strong>{" "}
            and was recommended through the{" "}
            <strong>
              Air Force Selection Board (AFSB)
            </strong>
            .
          </p>

          <p>
            That recommendation meant a lot to me.
            It represented months of preparation,
            discipline, uncertainty, and a dream I
            had genuinely pursued.
          </p>

          <p>
            I eventually took a six-month break from
            software to follow that path.
          </p>

          <p>
            Things didn't turn out the way I imagined.
          </p>

          <p>
            Eventually, I came back to the thing that
            had always felt natural to me:
          </p>

          <h3>building.</h3>

          <p>
            So I'm here again — building products,
            exploring systems, learning AI,
            experimenting with agents, and trying to
            understand software a little deeper every
            day.
          </p>

          <p className="story-ending">
            Not really starting over.
            <br />
            <strong>
              Just building from a different place.
            </strong>
          </p>
        </div>

      </div>
    </section>
  );
}