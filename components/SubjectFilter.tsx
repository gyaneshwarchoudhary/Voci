"use client";
import { subjects } from "@/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"; // ✅ use shadcn/ui wrapper, not raw radix
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const SubjectFilter = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("subject") || ""
  );

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (searchQuery === "all-subject") {
      params.delete("subject");
      router.replace(`${pathname}`, { scroll: false });
    } else if (searchQuery) {
      params.set("subject", searchQuery);
    } else {
      params.delete("subject");
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [searchQuery, pathname, router, searchParams]);

  return (
    <div>
      <Select
        onValueChange={(value) => setSearchQuery(value)}
        value={searchQuery}
      >
        <SelectTrigger className="input capitalize">
          <SelectValue placeholder="Subjects" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all-subject">All Subjects</SelectItem>
          {subjects.map((subject) => (
            <SelectItem value={subject} key={subject} className="capitalize">
              {subject}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default SubjectFilter;
