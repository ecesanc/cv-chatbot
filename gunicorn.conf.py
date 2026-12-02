# gunicorn loads this file automatically. The default worker timeout is 30 s,
# which is too short when the Gemma API is slow or overloaded.
timeout = 120
threads = 4
