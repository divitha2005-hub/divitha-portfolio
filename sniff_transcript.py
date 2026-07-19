import json

transcript_path = "/Users/divitha/.gemini/antigravity/brain/5aae539b-ea85-442d-bf83-38157067f377/.system_generated/logs/transcript.jsonl"

with open(transcript_path, "r", encoding="utf-8") as f:
    for line in f:
        try:
            step = json.loads(line)
            content = step.get("content", "")
            if "media__1784305" in content:
                print(f"Step {step.get('step_index')}: {content[:500]}...")
        except Exception as e:
            pass
