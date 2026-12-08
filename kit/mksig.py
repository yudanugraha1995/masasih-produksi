# usage: python3 mksig.py <timestamp> <out.json> id=sig id=sig ...  (field upload standar sign-upload)
import sys,json
AC="eyJhY3Rvcl90eXBlIjoidXNlciIsImFjdG9yX2lkIjoiZGMwMWQ2M2E4OTY2YzIzMGY0Y2EwZjMyY2IyY2NkMzUiLCJ1c2VyX2V4dGVybmFsX2lkIjoiMmY4MjEzODNmYzBkYjhmNzc3ZmNiOTVlYmJhZWM3IiwidXNlcl9jdXN0b21faWQiOiJ5dWRhbnVncmFoYTA3OTVAZ21haWwuY29tIiwiY29tcG9uZW50IjoiY29uc29sZSJ9"
ts=int(sys.argv[1]);out=sys.argv[2]
json.dump([{"upload_params":{"colors":0,"overwrite":True,"public_id":"masasih/"+a.split('=')[0],"timestamp":ts,"upload_preset":"default_media_library_upload_preset_030852d711f3","audit_context":AC},"api_key":"634664842158594","signature":a.split('=')[1],"cloud_name":"u5zqiuc2"} for a in sys.argv[3:]],open(out,'w'))
