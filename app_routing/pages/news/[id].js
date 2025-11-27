import { useRouter } from "next/router";

function DetailPages() {
  const router = useRouter();

  const { id } = router.query;

  return <h1>Detail Pages for {id}</h1>;
}

export default DetailPages;
