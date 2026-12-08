export const metadata = {
  title: 'Demo Videos',
  description: 'Demo videos showing how to use the software.'
}

const demos = [
  { id: 'IwOqHKs13AY', title: 'NismoTronicSA Setup' },
  { id: 'ww9C0TurPF0', title: 'NismoTronicSA SD Fueling' },
  { id: 't4GL4RxJdCc', title: 'NismoTronicSA Initial Startup' },
  { id: '9PCixP2qQNU', title: 'NismoTronicSA Idle Overview' },
  { id: 'V1ngs4d8LFM', title: 'eTune Guide' }
]

// Sandbox blocks the embed from navigating this page. Video ids are fixed strings.
const iframeSandbox = 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation'

export default function Demos() {
  return (
    <div className='w-full gap-4 py-4 pl-7 pr-4 xl:pl-4'>
      <h1 className='w-full text-center text-4xl font-bold'>Demo Videos</h1>
      <div className='m-10 mx-auto flex max-w-screen-lg flex-col gap-10 rounded-md border border-gray-300 p-4 shadow-lg shadow-primary/20'>
        {demos.map(demo => (
          <div key={demo.id} className='aspect-video w-full shadow-lg shadow-primary/20'>
            <iframe
              className='h-full w-full rounded-lg'
              src={`https://www.youtube-nocookie.com/embed/${demo.id}`}
              title={demo.title}
              allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'
              sandbox={iframeSandbox}
              referrerPolicy='strict-origin-when-cross-origin'
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </div>
  )
}
