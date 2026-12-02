# Exercise

Since the project looks a bit boring right now, let's add a picture!


The goal is to add an hourly image to the project.


Get a random picture from Lorem Picsum like https://picsum.photos/1200 and display it in the project. Find a way to store the image so it stays the same for 10 minutes.


- After 10 minutes have passed, you might give the old pic still one more time, and for the next request, there should be a new picture.


Make sure to cache the image into a persistent volume so that the API isn't needed for new images every time we access the application or the container crashes.


The best way to test what happens when your container shuts down is likely by shutting down the container, so you can add logic for that as well, for testing purposes.


# Commands to run this exercise

## Create cluster exposing port 8081

```
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube
```

## Deploy app into a K8S cluster with ClusterIP service and PV

```
kubectl apply -f manifests
```

Now you can access web page browsing localhost:8081