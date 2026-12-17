import ProjectPage from "../[slug]/page";

// BEAfrica uses the same project page as the other projects; its full website lives at /beafrica.
export const metadata = { title: "BEAfrica | BEA", description: "Bringing international cooperation closer, starting here in Milan." };

export default function Page() { return <ProjectPage params={Promise.resolve({ slug: "beafrica" })} />; }
