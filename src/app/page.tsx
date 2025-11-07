import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { deleteSnippet } from "@/actions/index"; // Import the delete action

//export const dynamic = "force-dynamic"; //Disable the caching feature 
//export const revalidate = 0; //Disable the caching feature

export default async function Home() {
  const snippets = await prisma.snippet.findMany();

  return (
    <>
        <h1 className="font-bold text-2xl m-3">Home</h1>
      <Card className="flex-col scroll-auto bg-gray-100 p-3 my-2 ml-20 w-250 max-h-108   align-middle justify-center">
        <div className=" flex  justify-items-center justify-between m-3">
          <h1 className="font-bold text-xl">Snippet</h1>
          <Link href={"/snippet/new"}>
            <Button>New</Button>
          </Link>
        </div>

        <div id="taskList" className="overflow-auto">
          {snippets.map((snippet) => (
          <Card
            key={snippet.id}
            className="flex-col flex-wrap bg-gray-50 p-3 my-2  align-middle justify-center "
          >
            <div className="flex justify-between ">
              <h3 className="font-bold">{snippet.title}</h3>
              
              <div className="flex gap-2">
                <Badge><Link href={`/snippet/${snippet.id}`}>view</Link></Badge>
               <Badge className="bg-red-500" onClick={deleteSnippet.bind(null, snippet.id)}>Delete</Badge>
              </div>
            </div>
          </Card>
        ))}
        </div>
      </Card>
    </>
  );
}
