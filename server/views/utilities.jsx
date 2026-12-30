var moment = require('moment')
var React = require('react');
var { URL, URLSearchParams } = require('url')

const LinkToFamily = (props) => {
  const englishPart = props.family.replace(/.*\((.*)\)/, '$1')
  return (
    <div className='biglist-item biglist-header'><a className='black' href={'/family/' + props.family}>{englishPart}</a></div>
  )
}

const LinkToCounty = (props) => {
  return (
    <div className='biglist-item biglist-header'><a className='black' href={'/place/' + props.state + '/' + props.county}>{props.county + ' County'}</a></div>
  )
}

const LinkToState = (props) => {
  return (
    <div className='biglist-item biglist-header'><a className='black' href={'/place/' + props.state}>{props.title}</a></div>
  )
}

const Thumbnail = (props) => {
  const p = props.photo
  const commonName = p['Common Name'] || 'Bird photo'
  const sciName = p['Scientific Name'] || ''
  const dateStr = p.Date || ''
  const formattedDate = p.DateObject ? moment(p.DateObject).format('MMM D, YYYY') : dateStr
  const encodedCommonName = encodeURIComponent(commonName)
  const taxonUrl = '/taxon/' + encodedCommonName
  const tripUrl = dateStr ? '/trip/' + dateStr : ''
  const thumbSrc = p['Thumbnail URL'] || p['Photo URL']
  const fullSrc = p['Photo URL'] || thumbSrc
  const hiddenClass = props.hidden ? ' bw-photo-hidden' : ''
  const captionMode = props.captionMode || 'species-date'

  let captionTitle = commonName
  let captionMeta = formattedDate
  if (captionMode === 'location-date') {
    captionTitle = p.Location || formattedDate
    captionMeta = p.Location ? formattedDate : ''
  } else if (captionMode === 'species-location') {
    captionTitle = commonName
    captionMeta = p.Location || ''
  }

  return (
    <button
      type='button'
      className={'bw-photo-card' + hiddenClass}
      data-bw-photo-card='1'
      data-photo-url={fullSrc}
      data-common-name={commonName}
      data-sci-name={sciName}
      data-date={formattedDate}
      data-location={p.Location || ''}
      data-web-uri={p.WebUri || ''}
      data-taxon-url={taxonUrl}
      data-trip-url={tripUrl}
      aria-label={'View ' + commonName + (formattedDate ? ' (' + formattedDate + ')' : '')}
    >
      <img
        src={thumbSrc}
        alt={commonName}
        loading='lazy'
        decoding='async'
      />
      {(captionTitle || captionMeta) && (
        <span className='bw-photo-caption'>
          {captionTitle && <span className='bw-photo-title'>{captionTitle}</span>}
          {captionMeta && <span className='bw-photo-meta'>{captionMeta}</span>}
        </span>
      )}
    </button>
  )
}

const PhotoGallery = (props) => {
  const rawPhotos = props.photos || []
  if (rawPhotos.length === 0) {
    return null
  }

  // Deduplicate photos that carry multiple species tags so the same image never appears twice in one grid
  const seenByKey = {}
  const photos = []
  for (let i = 0; i < rawPhotos.length; i++) {
    const p = rawPhotos[i]
    const key = p.ImageKey || p['Thumbnail URL'] || p['Photo URL'] || String(p.id)
    if (seenByKey[key]) {
      const existing = seenByKey[key]
      const existingNames = existing['Common Name'].split(' & ')
      if (p['Common Name'] && existingNames.indexOf(p['Common Name']) < 0) {
        existing['Common Name'] = existing['Common Name'] + ' & ' + p['Common Name']
      }
    } else {
      const copy = Object.assign({}, p)
      seenByKey[key] = copy
      photos.push(copy)
    }
  }

  const initialLimit = props.initialLimit || 24
  const hasMore = photos.length > initialLimit

  return (
    <section className='bw-gallery-section my-4' aria-label='Photo gallery'>
      <div className='bw-gallery-header'>
        <span className='bw-gallery-count'>
          {photos.length === 1 ? '1 photo' : photos.length + ' photos'}
        </span>
      </div>
      <div className='bw-gallery-grid' data-bw-gallery='1'>
        {photos.map((p, i) => (
          <Thumbnail
            key={p.id !== undefined ? p.id : i}
            photo={p}
            hidden={i >= initialLimit}
            captionMode={props.captionMode}
          />
        ))}
      </div>
      {hasMore && (
        <div className='mt-3 text-center'>
          <button
            type='button'
            className='btn btn-outline-secondary btn-sm'
            data-bw-show-all='1'
          >
            Show all {photos.length} photos
          </button>
        </div>
      )}
    </section>
  )
}

const TaxonLink = (props) => {
  let encodedCommonName = props.commonName.replace('/','%2F')
  return (
    <div key={props.commonName} className='biglist-item'><a className='black' href={'/taxon/' + encodedCommonName}>{props.commonName}</a></div>
  )
}

const TripLink = (props) => {
  return (
    <div className='biglist-item'>
      <a className='black' href={'/trip/' + moment(props.tuple.dateObject).format('YYYY-MM-DD')}>{moment(props.tuple.dateObject).format('MMM DD, YYYY')}</a> {props.tuple.customDayName}
    </div>
  )
}

const MonthGraph = (props) => {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const counts = props.byMonth.map(d => d.length)
  const maxCount = Math.max(1, Math.max.apply(null, counts))
  const width = 520
  const height = 220
  const padLeft = 14
  const padRight = 14
  const padTop = 24
  const padBottom = 28
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom
  const step = plotW / labels.length
  const barW = Math.floor(step * 0.65)
  const total = counts.reduce((a, b) => a + b, 0)

  return (
    <svg
      className='bw-month-chart'
      viewBox={'0 0 ' + width + ' ' + height}
      role='img'
      aria-label={'Monthly sightings chart (' + total + ' total sightings)'}
    >
      <line x1={padLeft} y1={padTop + plotH} x2={width - padRight} y2={padTop + plotH} stroke='#dee2e6' strokeWidth='1' />
      {counts.map((c, idx) => {
        const barH = c > 0 ? Math.max(2, Math.round((c / maxCount) * plotH)) : 0
        const x = padLeft + idx * step + (step - barW) / 2
        const y = padTop + plotH - barH
        return (
          <g key={labels[idx]}>
            {barH > 0 && (
              <rect x={x} y={y} width={barW} height={barH} rx='3' fill='#4c8bf5'>
                <title>{labels[idx] + ': ' + c + ' sightings'}</title>
              </rect>
            )}
            {c > 0 && (
              <text x={x + barW / 2} y={y - 5} textAnchor='middle' fontSize='11' fill='#495057'>
                {c}
              </text>
            )}
            <text x={x + barW / 2} y={padTop + plotH + 16} textAnchor='middle' fontSize='11' fill='#6c757d'>
              {labels[idx]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export { LinkToFamily, LinkToState, LinkToCounty, Thumbnail, PhotoGallery, TripLink, TaxonLink, MonthGraph }