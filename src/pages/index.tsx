import Layout from "@/components/Layout";
import Button from "@/components/library/Button";
import Link from "@/components/library/Link";
import { userAtom } from "@/scripts/atoms/state";
import { useAtom } from "jotai";


export default function Home() {
  const [user] = useAtom<User>(userAtom);


  return (
    <Layout>
      <main className="home">
        <h1>Tabletop of<br/>Many Things</h1>

        {user.accessLevel >= 1 ?
          <Button style={{ margin: 'auto' }} variants={['link', 'dark', 'x-large']}>
            <Link to="/play">Play Now</Link>
          </Button>
          :
          <h2>Comming Soon!</h2>
        }
      </main>
    </Layout>
  );
}
