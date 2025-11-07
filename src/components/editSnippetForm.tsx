"use client";
import { Editor } from "@monaco-editor/react";
import React from "react";
import type { Snippet } from "@prisma/client";
import { Button } from "./ui/button";
import { saveSnippet } from "@/actions/index";

const EditSnippetForm = ({ snippet }: { snippet: Snippet }) => {
  const [code, setCode] = React.useState(snippet.code);
  const setCodeHandeler = (value: string = "") => {
    setCode(value);
  };

  //con't use server action here so we create action fondet and their index.ts in src
  const snippetAction = saveSnippet.bind(null, snippet.id, code);
  return (
    <div>
        <form className="flex justify-between mb-4" action={snippetAction}>
          <h1 className="font-bold text-2xl mb-4">Editing: {snippet.title}</h1>
          <Button type="submit">Save</Button>
        </form>
      
      <Editor
        height="60vh"
        theme="vs-dark"
        defaultLanguage="javascript"
        defaultValue={code}
        onChange={setCodeHandeler}
      />
      ;
    </div>
  );
};

export default EditSnippetForm;
