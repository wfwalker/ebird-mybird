var React = require('react');
import DefaultLayout from './layouts/default.jsx'
import BirdwalkerComponent from './birdwalkercomponent.jsx'
import PageHeading from './pageheading.jsx'
import { PhotoGallery } from './utilities.jsx'

class Photos extends BirdwalkerComponent {
  constructor(props) {
    super(props);
  }

  generateFamilyCard(familyName, familyPhotos, speciesList) {
    let coverImage = familyPhotos[Math.floor(Math.random() * familyPhotos.length)]
    let englishFamily = this.commonNameFromEbirdFamily(familyName)
    let speciesCount = speciesList ? speciesList.length : 0
    let photoCount = familyPhotos.length
    let thumbSrc = coverImage['Thumbnail URL'] || coverImage['Photo URL']

    return (
      <a key={familyName} className='bw-photo-card bw-family-card' href={'/family/' + encodeURIComponent(familyName)}>
        <img
          src={thumbSrc}
          alt={englishFamily}
          loading='lazy'
          decoding='async'
        />
        <span className='bw-photo-caption'>
          <span className='bw-photo-title'>{englishFamily}</span>
          <span className='bw-photo-meta'>
            {speciesCount} {speciesCount === 1 ? 'species' : 'species'} &middot; {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          </span>
        </span>
      </a>
    )
  }

  render() {
    let familyNames = Object.keys(this.props.hierarchy)
    let photosThisWeek = this.props.photosThisWeek || []

    return (
      <DefaultLayout title='Photos'>
        <div className='row'>
          <div className='col-md-12'>
            <PageHeading title='Welcome to BirdWalker' />
            <p className='lead'>Birding photos and trip reports by Bill Walker and Mary Wisnewski, California birders based in Santa Clara County. We've been collecting our trip reports since 1996.</p>

            <p className='lead'>Some of our favorite places to go birding include
              {' '} <a className='black' href='/place/US-CA/Santa Clara/Charleston Slough'>Charleston Slough</a> and
              {' '} <a className='black' href='/place/US-CA/Santa Clara/Palo Alto Duck Pond'>the Duck Pond</a> in Palo Alto,
              {' '} <a className='black' href='/place/US-CA/Glenn'>Sacramento National Wildlife Refuge</a>, and
              {' '} <a className='black' href='/place/US-TX/Hidalgo'>the Rio Grande Valley</a> in Texas.
            </p>

            <p className='lead'>
              You can also see these sightings at <a target='_blank' rel='noopener noreferrer' href='https://ebird.org/profile/Mjk5MjQ/world'>Bill's eBird profile</a>, or browse our full photo portfolio at <a target='_blank' rel='noopener noreferrer' href='https://www.birdwalker.com'>birdwalker.com</a>.
            </p>
          </div>
        </div>

        {photosThisWeek.length > 0 && (
          <div className='mt-3'>
            <PageHeading
              href={'/photos/dayofyear/' + this.props.currentDayOfYear}
              title={'Photos from ' + this.props.startDayOfYear + ' – ' + this.props.endDayOfYear}
            />
            <PhotoGallery photos={photosThisWeek} initialLimit={8} />
          </div>
        )}

        <div className='mt-4'>
          <PageHeading title={this.props.numSpecies + ' species photographed across ' + familyNames.length + ' families'} />
          <div className='bw-gallery-grid'>
            {familyNames.map(familyName =>
              this.generateFamilyCard(
                familyName,
                this.props.photosByFamily[familyName],
                this.props.hierarchy[familyName]
              )
            )}
          </div>
        </div>

      </DefaultLayout>
    )
  }
}

export default Photos
