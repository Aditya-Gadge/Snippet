import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { deleteSnippet } from "@/actions/index";
import { notFound } from "next/navigation";

type SnipppetDetailsProps = {
  params: Promise<{ id: string }>;
};

const SnippetView: React.FC<SnipppetDetailsProps> = async ({ params }) => {
  const id = parseInt((await params).id);



  const snippet = await prisma.snippet.findUnique({
    where: { id },
  });

  if (!snippet) notFound();

  const deleteHandler = deleteSnippet.bind(null, id);

  if (!snippet) {
    notFound(); // Call the function instead of returning it
  }

  return (
    <div className="flex flex-col justify-center">
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-bold text-2xl">{snippet.title}</h1>
        <div className="flex gap-2">
          <Link href={`/snippet/${id}/edit`}>
            <Button>Edit</Button>
          </Link>
          <form action={deleteHandler}>
            <Button type="submit" className="bg-red-600 text-white">
              Delete
            </Button>
          </form>
        </div>
      </div>
      <Card className="bg-gray-100 text-lg p-4 rounded">
        <pre>
          <code>{snippet.code}</code>
        </pre>
      </Card>
    </div>
  );
};

export default SnippetView;


export async function generateStaticParams() {
  const snippets = await prisma.snippet.findMany();
  return snippets.map((snippet) => (
    {id: snippet.id.toString(),}
  ));
}