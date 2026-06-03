import { useState } from "react";
import { useNavigate } from "react-router-dom";

type TagsProps = {
    initialTags?: string;
};

export default function Tags({ initialTags = "" }: TagsProps) {

    const navigate = useNavigate();

    const [tags] = useState<string[]>(
        initialTags.split(",").map((t) => t.trim()).filter(Boolean)
    );

    if (tags.length === 0) return null;

    const handleSearchByTag = (tag: string) => {
        navigate(`/noticias?q=${encodeURIComponent(tag)}`);
    };

    return (
        <div className="post-tags">
            {/*<span className="post-tags-label">Tags</span>*/}
            <div className="post-tags-list">
                {tags.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        className="post-tag"
                        onClick={() => handleSearchByTag(tag)}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    );
}
