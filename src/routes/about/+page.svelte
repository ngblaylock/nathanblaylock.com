<script lang="ts">
  import Seo from '$components/Seo.svelte';
  import MyStack from './MyStack.svelte';
</script>

<Seo title="About" />

<div class="container">
  <div
    class="row align-items-center"
    data-aos="fade-up"
  >
    <div class="col-sm-3">
      <img
        src="/images/optimized/profile/sm_blaylock-nathan.jpg"
        alt="Nathan Blaylock Portrait"
        class="rounded img-fluid"
      />
    </div>
    <div class="col-sm-9">
      <p>
        I'm a User Experience Engineer who thrives on finding creative solutions
        to complex problems. With a background in graphic design, I bring a
        strong visual foundation to full stack web development, focusing on
        frontend architecture, design systems, and interaction design.
      </p>

      <p>
        I regularly lead projects from start to finish, covering planning,
        requirement definition, interface and system design, implementation,
        testing, and deployment. I hold a Master of Arts from Utah State
        University and am UX Certified by the <a
          href="https://www.nngroup.com/"
          target="_blank">Nielsen Norman Group</a
        >, a world leader in research-based user experience design.
      </p>
    </div>
  </div>

  <div
    class="row mt-3 mt-md-5"
    data-aos="fade-up"
  >
    <div class="col-md-6">
      <h3>Career</h3>
      <div class="grouping">
        <h4>Space Dynamics Laboratory</h4>
        <ul>
          <li>
            <strong>UX/UI Lead</strong>
            <ul>
              <li>
                Conduct UI reviews and facilitate UX activities across projects
                at varying scales.
              </li>
              <li>
                Create design systems from the ground up and maintain hybrid
                design systems across applications.
              </li>
            </ul>
          </li>
          <li>
            <strong>Project Manager &amp; Development Lead</strong>
            <ul>
              <li>
                Lead internal web applications through the full lifecycle,
                including planning, requirement definition, interface and system
                design, implementation, testing, and deployment.
              </li>
              <li>
                Develop and maintain external websites, including the Small
                Satellite Conference virtual conference site in 2020 and 2021.
              </li>
            </ul>
          </li>
        </ul>
        <h4 class="mt-4">CEHS - Utah State University</h4>
        <ul>
          <li>
            Led website design and development across various department and
            program sites.
          </li>
          <li>
            Supported multimedia efforts across graphic design, branding,
            photography, videography, and tech support.
          </li>
        </ul>
        <h4 class="mt-4">Freelance</h4>
        <ul>
          <li>
            Built small to medium websites and branding for clients as needed.
          </li>
        </ul>
      </div>
    </div>
    <div
      class="col-md-6 mt-5 mt-md-0"
      data-aos="fade-up"
    >
      <h3>Education</h3>
      <div class="grouping">
        <h4>Nielsen Norman Group</h4>
        <ul>
          <li>
            <strong>UX Certification (2026)</strong> - Attended training courses
            and passed exams related to Interaction Design, User Research, and UX
            Management.
          </li>
        </ul>
        <h4>Utah State University</h4>
        <ul>
          <li>
            <strong>Master of Arts (2017)</strong> - Instructional Technology and
            Learning Sciences. Area of study: User Experience Design.
          </li>
          <li>
            <strong>Bachelor of Science (2016)</strong> - Major in Art and Design,
            double minor in Computer Science and Multimedia Development. Areas of
            study: Graphic Design, Web Development, and other multimedia skills.
          </li>
        </ul>
        <h4>Snow College</h4>
        <ul>
          <li>
            <strong>Associate of Arts (2013)</strong>, focusing on general
            education and foundational art classes.
          </li>
        </ul>
      </div>
    </div>
    <div class="col-12 mt-5">
      <MyStack />
    </div>
  </div>
</div>

<style lang="scss">
  .grouping {
    border-left: 1px solid $gray-300;
    padding-left: 24px;
    padding-top: 6px;
    h4 {
      margin-top: 0.25em;
      &::before {
        content: '';
        position: absolute;
        margin-top: 8px;
        width: 16px;
        height: 16px;
        border-radius: 20px;
        background: $primary;
        margin-left: -32px;
        :global([data-bs-theme='dark']) & {
          background: $red-400;
        }
      }
    }
  }
</style>
