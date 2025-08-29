"use client";
import { useParams } from "next/navigation";

export default function ChatConversationPage() {
  const params = useParams();
  const userId = params.userId as string;
  return <h1>{`User - ${userId}`}</h1>;
}
