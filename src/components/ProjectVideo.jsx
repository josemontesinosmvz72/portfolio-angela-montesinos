// Vídeo propio de un proyecto (16:9): muestra la portada y solo se descarga al darle al play
function ProjectVideo({ src, poster, label }) {
  return (
    <video
      src={src}
      poster={poster}
      aria-label={label}
      width="1920"
      height="1080"
      className="aspect-video h-auto w-full rounded-2xl bg-black md:rounded-3xl"
      controls
      playsInline
      preload="none"
    />
  )
}

export default ProjectVideo
