/**
 * Design reminder — Minimal Academic CV:
 * Follow the gyx-gloria.github.io reference: a white, narrow, document-like academic
 * homepage with a left-text/right-portrait introduction and plain vertical sections.
 */
const scholarProfile =
  "https://scholar.google.com/citations?view_op=list_works&hl=zh-CN&user=z0qx-qMAAAAJ";
const advisorChen =
  "https://scholar.google.com/citations?user=rODiYsoAAAAJ&hl=en";
const advisorLi =
  "https://scholar.google.com/citations?hl=en&user=x_z7k4QAAAAJ&view_op=list_works&sortby=pubdate";
const negen1Url =
  "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=z0qx-qMAAAAJ&citation_for_view=z0qx-qMAAAAJ:d1gkVwhDpl0C";
const mlcofsynUrl = "https://github.com/ShuSmeMat/MlCOFSyn";

const publications = [
  {
    title:
      "Taming Two-Dimensional Polymerization by a Machine-Learning Discovered Crystallization Model",
    authors: <><strong>J. Tian</strong>, K. A. Treaster, L. Xiong, Z. Wang, A. M. Evans, H. Li</>,
    venue: "Angewandte Chemie International Edition, 63(39), e202408937",
    year: "2024",
    doiUrl: "https://doi.org/10.1002/anie.202408937",
    codeUrl: "https://github.com/ShuSmeMat/MlCOFSyn",
  },
  {
    title:
      "Intrinsic Mechanical Properties of Two-Dimensional Covalent Organic Frameworks",
    authors: <>L. Xiong, C. Fu, <strong>J. Tian</strong>, Y. Geng, L. Han, H. Zhang, H. Li</>,
    venue: "Chemical Science, 16(35), 15913–15925",
    year: "2025",
    doiUrl: "https://doi.org/10.1039/d5sc02180d",
  },
  {
    title:
      "MlCOFSyn: A Machine Learning Framework To Facilitate the Synthesis of 2D Covalent Organic Frameworks",
    authors: <>Y. Shi*, <strong>J. Tian</strong>*, H. Li</>,
    venue: "Journal of Chemical Information and Modeling, 65(12), 6027–6037",
    year: "2025",
    doiUrl: "https://doi.org/10.1021/acs.jcim.5c00446",
    codeUrl: "https://github.com/ShuSmeMat/MlCOFSyn",
  },
  {
    title:
      "Atomistic Structure, Motion, and Thermal Conductivity of van der Waals Grain Boundaries in Two-Dimensional Covalent Organic Frameworks",
    authors: <>L. Xiong, Z. Wang, <strong>J. Tian</strong>, K. Du, J.-L. Brédas, H. Li</>,
    venue: "Advanced Functional Materials, e22089",
    year: "2026",
    doiUrl: "https://doi.org/10.1002/adfm.202522089",
  },
];

export default function Home() {
  return (
    <div className="academic-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" className="content-column">
        <section className="profile" aria-labelledby="profile-name">
          <div className="profile__text">
            <h1 id="profile-name">Jiaxin Tian</h1>
            <p>
              I am a Ph.D. student in Chemical and Biological Engineering at The Hong Kong
              University of Science and Technology (HKUST), advised by{" "}
              <a href={advisorChen} target="_blank" rel="noreferrer">Prof. Shensheng Chen</a>.
              Combining a Computer Science background (B.Eng., BIT) with statistical biophysics
              training (Ph.D., HKUST), I build physics-informed ML frameworks to model and design
              biomolecular and polymeric systems.
            </p>
            <p>
              Currently, I focus on the conformational thermodynamics and liquid–liquid phase
              separation (LLPS) of <strong>intrinsically disordered proteins (IDPs)</strong>:
            </p>
            <ul className="profile__list">
              <li>
                <strong>Interpretable Physics-Informed GNNs:</strong> Developing physically
                transparent GNNs (<em>b</em><sub>2</sub>Net) that embed explicit-solvent pair
                thermodynamics (<em>b</em><sub>2,<em>ij</em></sub>) and polymer scaling physics to
                predict multi-scale observables (<em>R</em><sub>g</sub>, <em>B</em><sub>2</sub>, ln{" "}
                <em>c</em><sub>sat</sub>) without heuristic descriptors.
              </li>
              <li>
                <strong>Next-Gen Force Fields &amp; Generative PMFs:</strong> Designing bottom-up
                soft-core <strong>coarse-grained (CG) force fields</strong> and{" "}
                <strong>generative models for solvent-mediated PMFs</strong> to bridge atomistic
                hydration physics with high-throughput sampling and macromolecular design.
              </li>
            </ul>
            <p>
              Previously, during my M.S. at Shanghai University with{" "}
              <a href={advisorLi} target="_blank" rel="noreferrer">Prof. Haoyuan Li</a>, I built
              simulation-to-experiment ML pipelines for 2D polymeric materials—discovering
              interpretable non-classical crystallization equations from kMC simulations (
              <a href={negen1Url} target="_blank" rel="noreferrer">NEgen1</a>,{" "}
              <em>Angew. Chem. Int. Ed.</em>, 2024), shipping an open-source Bayesian inverse-design
              platform (
              <a href={mlcofsynUrl} target="_blank" rel="noreferrer">MlCOFSyn</a>,{" "}
              <em>J. Chem. Inf. Model.</em>, 2025), and studying atomistic mechanics and transport (
              <em>Chem. Sci.</em>, 2025; <em>Adv. Funct. Mater.</em>, 2026), and developed visual
              simulation software for photoresist modeling workflows.
            </p>
            <p>
              My goal is to turn rigorous physical priors into{" "}
              <strong>scalable foundation models, accurate force fields, and production-ready computational pipelines</strong>.
            </p>
            <div className="profile__links" aria-label="Academic links">
              <a href="mailto:jtianaq@connect.ust.hk">Email</a>
              <span>/</span>
              <a href={scholarProfile} target="_blank" rel="noreferrer">Google Scholar</a>
            </div>
          </div>
        </section>

        <section className="cv-section" id="education" aria-labelledby="education-title">
          <h2 id="education-title" className="section-title">
            <img className="section-title__icon section-title__icon--head" src="/assets/jiaxin-calico-head.jpg" alt="Erbao" />
            Education
          </h2>
          <ul className="cv-list">
            <li>
              <span className="cv-list__main"><strong>Ph.D.</strong> @ The Hong Kong University of Science and Technology, 2025–present</span>
              <span>Department of Chemical &amp; Biological Engineering · Advisor: <a href={advisorChen} target="_blank" rel="noreferrer">Prof. Shensheng Chen</a></span>
            </li>
            <li>
              <span className="cv-list__main"><strong>M.Sc.</strong> @ Shanghai University</span>
              <span>School of Microelectronics · Advisor: <a href={advisorLi} target="_blank" rel="noreferrer">Prof. Haoyuan Li</a></span>
            </li>
            <li>
              <span className="cv-list__main"><strong>B.Eng.</strong> @ Beijing Institute of Technology</span>
              <span>School of Computer Science &amp; Technology · Dual Degree in Economics</span>
            </li>
          </ul>
          <p className="cv-tech-stack">
            <strong>Technical Stack:</strong> PyTorch / PyG · OpenMM / GROMACS / LAMMPS · PMF &amp; Enhanced Sampling (ABF / Umbrella Sampling / Metadynamics) · Bayesian Opt.
          </p>
        </section>

        <section className="cv-section" id="research" aria-labelledby="research-title">
          <h2 id="research-title" className="section-title">
            <img className="section-title__icon" src="/assets/jiaxin-cat-avatar.png" alt="Heihei" />
            Research Interests
          </h2>
          <ul className="cv-list cv-list--compact">
            <li>
              <span className="cv-list__main"><strong>Generative &amp; Physics-Informed AI</strong></span>
              <span>Interpretable, thermodynamics-guided GNNs and diffusion/flow-matching models for multi-scale molecular systems.</span>
            </li>
            <li>
              <span className="cv-list__main"><strong>Multi-Scale Force Fields &amp; Generative PMFs</strong></span>
              <span>Bottom-up, all-atom-derived soft-core coarse-grained force fields and generative explicit-solvent PMF modeling for fast, accurate free-energy calculation.</span>
            </li>
            <li>
              <span className="cv-list__main"><strong>Biomolecular Dynamics &amp; Formulation Physics</strong></span>
              <span>Conformational sampling, intermolecular virial interactions, solubility, and phase behavior of flexible proteins, peptides, and polymers.</span>
            </li>
            <li>
              <span className="cv-list__main"><strong>Inverse Design &amp; Closed-Loop Software</strong></span>
              <span>Symbolic equation discovery, active/Bayesian optimization, and open-source platforms linking molecular simulation with wet-lab synthesis.</span>
            </li>
          </ul>
        </section>

        <section className="cv-section publications" id="publications" aria-labelledby="publications-title">
          <div className="section-heading-row">
            <h2 id="publications-title" className="section-title">
              <img className="section-title__icon section-title__icon--center" src="/assets/jiaxin-dog-full.jpg" alt="Nuomi (from Mia)" />
              Publications
            </h2>
            <a href={scholarProfile} target="_blank" rel="noreferrer">Google Scholar ↗</a>
          </div>
          <p className="section-note">* indicates equal contribution.</p>
          <div className="publication-list">
            {publications.map((publication) => (
              <article className="publication-item" key={publication.title}>
                <div className="publication-item__year">{publication.year}</div>
                <div>
                  <h3>{publication.title}</h3>
                  <p>{publication.authors}</p>
                  <p className="publication-item__venue">{publication.venue}</p>
                  <div className="publication-item__actions">
                    <a className="pub-btn" href={publication.doiUrl} target="_blank" rel="noreferrer">
                      Paper (DOI) ↗
                    </a>
                    {publication.codeUrl && (
                      <a className="pub-btn" href={publication.codeUrl} target="_blank" rel="noreferrer">
                        Code ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="page-footer">
        <p>© {new Date().getFullYear()} Jiaxin Tian</p>
        <p className="page-footer__pets">(Erbao, Heihei, Nuomi (from Mia))</p>
      </footer>
    </div>
  );
}
