import {auth, signIn, signOut} from "@/app/auth";

export default async function HomePage() {
  const session = await auth();

  return (
      <main style={{ padding: 24 }}>
        {!session?.user ? (
            <>
              <h1>Not logged in</h1>

              <form
                  action={async () => {
                    "use server";
                    await signIn("google");
                  }}
              >
                <button type="submit">Login with Google</button>
              </form>
            </>
        ) : (
            <>
              <h1>Logged in</h1>

              <pre>{JSON.stringify(session.user, null, 2)}</pre>

              <form
                  action={async () => {
                    "use server";
                    await signOut();
                  }}
              >
                <button type="submit">Logout</button>
              </form>
            </>
        )}
      </main>
  );
}