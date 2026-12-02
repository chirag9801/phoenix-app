FROM python:3.10-slim

WORKDIR /app

ADD . /app

RUN pip install -r requirements.txt

ENTRYPOINT [ "python" ]

CMD [ "app.py" ]