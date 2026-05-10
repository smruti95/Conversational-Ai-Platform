# import httpx
# import asyncio
# import json

# async def test_stream():
#     url = "http://localhost:11434/api/chat"
#     payload = {
#         "model": "llama3",
#         "messages": [{"role": "user", "content": "What is the capital of France?"}],
#         "stream": True
#     }
    
#     timeout = httpx.Timeout(connect=10.0, read=300.0, write=30.0, pool=10.0)
    
#     try:
#         async with httpx.AsyncClient(timeout=timeout) as client:
#             async with client.stream("POST", url, json=payload) as response:
#                 print(f"Status: {response.status_code}")
#                 async for line in response.aiter_lines():
#                     if line:
#                         chunk = json.loads(line)
#                         if "message" in chunk:
#                             print(chunk["message"].get("content", ""), end="", flush=True)
#                         if chunk.get("done"):
#                             print("\nDone!")
#                             break
#     except Exception as e:
#         print(f"\nError: {type(e).__name__}: {str(e)}")

# if __name__ == "__main__":
#     asyncio.run(test_stream())
