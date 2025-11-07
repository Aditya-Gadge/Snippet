import { prisma } from "@/lib/prisma";
import EditSnippetForm from "@/components/editSnippetForm";
import React from "react";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id  = parseInt((await params).id);
  const snipppet = await prisma.snippet.findUnique({
        where: { id: id },
      });
  if (!snipppet) {
    return <div>Snippet not found</div>;
  }
  return (
    <div>
      <EditSnippetForm snippet={snipppet}/>
    </div>
  );
};

export default page;
