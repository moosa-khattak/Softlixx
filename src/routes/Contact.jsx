import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/Contact')({
  component: React.lazy(()=>import("../Pages/Contact/Contact")),
})


