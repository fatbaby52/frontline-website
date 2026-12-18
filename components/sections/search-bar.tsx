"use client";

import { useState, useRef } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";
import { Container } from "@/components/layout/container";

interface SearchBarProps {
  embedded?: boolean;
  onResponse?: (question: string, answer: string) => void;
}

export function SearchBar({ onResponse, embedded = false }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasAsked, setHasAsked] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [leadError, setLeadError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userQuery = query.trim();
    setIsLoading(true);
    setHasAsked(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: userQuery }],
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();
      setAnswer(data.message);
      setShowForm(true);
      onResponse?.(userQuery, data.message);
    } catch {
      setAnswer(
        "I'm having trouble connecting right now. Please call us at (831) 262-2847 or email alex@frontline.rentals for assistance."
      );
      setShowForm(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formDataToSend = new URLSearchParams();
      formDataToSend.append("form-name", "search-lead");
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("question", query);
      formDataToSend.append("answer", answer);

      const response = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formDataToSend.toString(),
      });

      if (!response.ok) throw new Error("Failed to submit");
      setLeadError(false);
      setFormSubmitted(true);
    } catch {
      setLeadError(true);
    }
  };

  const handleNewQuestion = () => {
    setQuery("");
    setAnswer("");
    setHasAsked(false);
    setShowForm(false);
    setFormSubmitted(false);
    setFormData({ name: "", email: "", phone: "" });
    inputRef.current?.focus();
  };

  const body = (
        <div className={embedded ? "" : "max-w-3xl"}>
          {/* Search Input */}
          <div className="border-2 border-ink bg-paper p-2">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={embedded ? "Ask about rates or delivery" : "Ask about equipment, pricing, delivery..."}
                  aria-label="Ask a question about our equipment"
                  className="w-full border-0 bg-transparent px-4 py-3 text-base outline-none placeholder:text-muted-foreground/70"
                  disabled={isLoading || hasAsked}
                />
              </div>
              {!hasAsked && (
                <button
                  type="submit"
                  aria-label="Ask"
                  disabled={!query.trim() || isLoading}
                  className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-primary text-primary-foreground transition-colors hover:bg-primary-light disabled:opacity-40"
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                </button>
              )}
            </form>

            {/* Answer Display */}
            {hasAsked && (
              <div className="mt-2 border-t border-border p-5">
                {isLoading ? (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Finding the best answer...</span>
                  </div>
                ) : (
                  <>
                    <p className="text-foreground leading-relaxed">{answer}</p>

                    {/* Lead Capture Form */}
                    {showForm && !formSubmitted && (
                      <div className="mt-6 border-t border-primary/10 pt-6">
                        <p className="mb-4 font-medium text-foreground">
                          Want us to follow up with more details?
                        </p>
                        <form onSubmit={handleFormSubmit} className="space-y-3">
                          <div className="grid gap-3 sm:grid-cols-3">
                            <input
                              type="text"
                              placeholder="Your name"
                              aria-label="Your name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="border border-border bg-paper px-4 py-2.5 text-sm outline-none focus:border-primary"
                              required
                            />
                            <input
                              type="email"
                              placeholder="Email address"
                              aria-label="Email address"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="border border-border bg-paper px-4 py-2.5 text-sm outline-none focus:border-primary"
                              required
                            />
                            <input
                              type="tel"
                              placeholder="Phone (optional)"
                              aria-label="Phone (optional)"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="border border-border bg-paper px-4 py-2.5 text-sm outline-none focus:border-primary"
                            />
                          </div>
                          <div className="flex gap-3">
                            <button
                              type="submit"
                              className="rounded-[2px] bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-light"
                            >
                              Send My Info
                            </button>
                            <button
                              type="button"
                              onClick={handleNewQuestion}
                              className="rounded-[2px] border border-foreground/25 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.04]"
                            >
                              Ask Another Question
                            </button>
                          </div>
                        {leadError && (
                            <p role="alert" className="text-sm text-destructive">
                              That did not go through. Please call (831) 262-2847.
                            </p>
                          )}
                        </form>
                      </div>
                    )}

                    {/* Success Message */}
                    {formSubmitted && (
                      <div className="mt-6 border-t border-primary/10 pt-6">
                        <div className="flex items-center gap-3 text-primary">
                          <div className="flex h-8 w-8 items-center justify-center bg-teal-light">
                            <Sparkles className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold">Thanks! We'll be in touch soon.</p>
                            <p className="text-sm text-muted-foreground">Within 2 hours during business hours.</p>
                          </div>
                        </div>
                        <button
                          onClick={handleNewQuestion}
                          className="mt-4 text-sm font-medium text-primary hover:underline"
                        >
                          Ask another question →
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
  );

  if (embedded) return body;

  return (
    <section className="pb-10 pt-10">
      <Container>{body}</Container>
    </section>
  );
}
