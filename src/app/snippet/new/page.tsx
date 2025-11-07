'use client'
import React, { useActionState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import  * as actions from '@/actions'

const page = () => {

  const [formStateData, createsnippetAction] = useActionState(actions.createsnippet, {message:''})
  return (
    <form className='flex-col justify-center'  action={createsnippetAction}>
      <div className='flex gap-2 m-3 '>
        <Label>Title:</Label>
        <Input type="text" placeholder="Title" name='title' id='title'/>
      </div>
      <div className='flex gap-2 m-3 '>
        <Label>Code:</Label>
        <Textarea placeholder="Code"  name='code' id='code'/>
      </div >
      {formStateData.message && <div className="bg-red-300 border-2 border-red-600">{formStateData.message}</div>}
      <Button className='align-middle block my-2 ' type="submit" ><div>New</div></Button>
    </form>
  )
}

export default page