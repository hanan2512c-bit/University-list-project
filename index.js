const maintable = document.getElementById('main-table')
const button = document.getElementsByClassName('filter-btn')

// 30 Pakistani universities — every entry below was individually verified
// via live web search against the university's own official site (June 2026).
// 37 Pakistani universities — every entry below was individually verified
// via live web search against the university's own official site (June 2026).
// Each entry includes a sequential serial number (sno).
const universities = [
    {
        sno: 1,
        city_status: "Federal",
        University: "Quaid-i-Azam University",
        Established: "1967",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://qau.edu.pk"
    },
    {
        sno: 2,
        city_status: "Federal",
        University: "Pakistan Institute of Engineering and Applied Sciences",
        Established: "1967",
        Campuses: null,
        Specialization: "Engineering & Applied Sciences",
        Type: "public",
        url: "https://www.pieas.edu.pk"
    },
    {
        sno: 3,
        city_status: "Federal",
        University: "National University of Sciences and Technology",
        Established: "1991",
        Campuses: "Quetta",
        Specialization: "General",
        Type: "public",
        url: "https://nust.edu.pk"
    },
    {
        sno: 4,
        city_status: "Federal",
        University: "Allama Iqbal Open University",
        Established: "1974",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://www.aiou.edu.pk"
    },
    {
        sno: 5,
        city_status: "Federal",
        University: "International Islamic University, Islamabad",
        Established: "1980",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://www.iiu.edu.pk"
    },
    {
        sno: 6,
        city_status: "Federal",
        University: "COMSATS University",
        Established: "1998",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://www.comsats.edu.pk"
    },
    {
        sno: 7,
        city_status: "Federal",
        University: "Bahria University",
        Established: "2000",
        Campuses: "Karachi, Lahore",
        Specialization: "General",
        Type: "public",
        url: "https://www.bahria.edu.pk"
    },
    {
        sno: 8,
        city_status: "punjab",
        University: "University of the Punjab",
        Established: "1882",
        Campuses: "Gujranwala, Jhelum, Khanspur",
        Specialization: "General",
        Type: "public",
        url: "https://pu.edu.pk"
    },
    {
        sno: 9,
        city_status: "punjab",
        University: "King Edward Medical University",
        Established: "1860",
        Campuses: null,
        Specialization: "Medical",
        Type: "public",
        url: "https://kemu.edu.pk"
    },
    {
        sno: 10,
        city_status: "punjab",
        University: "University of Engineering and Technology, Lahore",
        Established: "1921",
        Campuses: "Faisalabad, Sheikhupura, Gujranwala, Narowal",
        Specialization: "General",
        Type: "public",
        url: "https://www.uet.edu.pk"
    },
    {
        sno: 11,
        city_status: "punjab",
        University: "Lahore University of Management Sciences",
        Established: "1984",
        Campuses: null,
        Specialization: "General",
        Type: "Private",
        url: "https://lums.edu.pk"
    },
    {
        sno: 12,
        city_status: "punjab",
        University: "Government College University, Lahore",
        Established: "1864",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://gcu.edu.pk"
    },
    {
        sno: 13,
        city_status: "punjab",
        University: "University of Agriculture, Faisalabad",
        Established: "1906",
        Campuses: "Burewala, Toba Tek Singh, Depalpur",
        Specialization: "General",
        Type: "public",
        url: "https://web.uaf.edu.pk"
    },
    {
        sno: 14,
        city_status: "punjab",
        University: "Government College University, Faisalabad",
        Established: "1897",
        Campuses: "Layyah, Sahiwal, Chiniot",
        Specialization: "General",
        Type: "public",
        url: "https://gcuf.edu.pk"
    },
    {
        sno: 15,
        city_status: "punjab",
        University: "National Textile University",
        Established: "1959",
        Campuses: "Karachi",
        Specialization: "General",
        Type: "public",
        url: "https://www.ntu.edu.pk"
    },
    {
        sno: 16,
        city_status: "punjab",
        University: "The Islamia University of Bahawalpur",
        Established: "1925",
        Campuses: "Bahawalnagar, Rahim Yar Khan",
        Specialization: "General",
        Type: "public",
        url: "https://www.iub.edu.pk"
    },
    {
        sno: 17,
        city_status: "punjab",
        University: "University of Sargodha",
        Established: "1916",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://su.edu.pk"
    },
    {
        sno: 18,
        city_status: "punjab",
        University: "University of Gujrat",
        Established: "2004",
        Campuses: "Lahore, Rawalpindi, Mandi Bahauddin",
        Specialization: "General",
        Type: "public",
        url: "https://uog.edu.pk"
    },
    {
        sno: 19,
        city_status: "punjab",
        University: "Pir Mehr Ali Shah Arid Agriculture University",
        Established: "1970",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://www.uaar.edu.pk"
    },
    {
        sno: 20,
        city_status: "punjab",
        University: "Fatima Jinnah Women University",
        Established: "1998",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://fjwu.edu.pk"
    },
    {
        sno: 21,
        city_status: "sindh",
        University: "University of Karachi",
        Established: "1951",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://www.uok.edu.pk"
    },
    {
        sno: 22,
        city_status: "sindh",
        University: "NED University of Engineering and Technology",
        Established: "1922",
        Campuses: "Tharparkar",
        Specialization: "Engineering Science",
        Type: "public",
        url: "https://www.neduet.edu.pk"
    },
    {
        sno: 23,
        city_status: "sindh",
        University: "Aga Khan University",
        Established: "1983",
        Campuses: "London",
        Specialization: "General",
        Type: "Private",
        url: "https://www.aku.edu"
    },
    {
        sno: 24,
        city_status: "sindh",
        University: "University of Sindh",
        Established: "1947",
        Campuses: "Badin, Dadu, Mirpur Khas, Larkana",
        Specialization: "General",
        Type: "public",
        url: "https://usindh.edu.pk"
    },
    {
        sno: 25,
        city_status: "sindh",
        University: "Mehran University of Engineering and Technology",
        Established: "1963",
        Campuses: "Khairpur, Sujawal, Jacobabad, Umerkot",
        Specialization: "Engineering & Technology",
        Type: "public",
        url: "https://www.muet.edu.pk"
    },
    {
        sno: 26,
        city_status: "sindh",
        University: "Quaid-e-Awam University of Engineering, Science and Technology",
        Established: "1974",
        Campuses: "Larkana, Jacobabad",
        Specialization: "Engineering & Technology",
        Type: "public",
        url: "https://quest.edu.pk"
    },
    {
        sno: 27,
        city_status: "sindh",
        University: "Liaquat University of Medical and Health Sciences",
        Established: "1881",
        Campuses: "Thatta",
        Specialization: "Medical Science",
        Type: "public",
        url: "https://www.lumhs.edu.pk"
    },
    {
        sno: 28,
        city_status: "khyber-pakhtunkhwa",
        University: "University of Peshawar",
        Established: "1950",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://uop.edu.pk"
    },
    {
        sno: 29,
        city_status: "khyber-pakhtunkhwa",
        University: "Khyber Medical University",
        Established: "2007",
        Campuses: "Abbottabad, Bannu, D.I. Khan, Saidu Sharif",
        Specialization: "Medical Sciences",
        Type: "public",
        url: "https://kmu.edu.pk"
    },
    {
        sno: 30,
        city_status: "khyber-pakhtunkhwa",
        University: "Abdul Wali Khan University Mardan",
        Established: "2009",
        Campuses: "Chitral, Pabbi",
        Specialization: "General",
        Type: "public",
        url: "https://awkum.edu.pk"
    },
    {
        sno: 31,
        city_status: "khyber-pakhtunkhwa",
        University: "Hazara University",
        Established: "2002",
        Campuses: "Battagram",
        Specialization: "General",
        Type: "public",
        url: "https://www.hu.edu.pk"
    },
    {
        sno: 32,
        city_status: "balochistan",
        University: "University of Balochistan",
        Established: "1970",
        Campuses: "Mastung, Kharan, Pishin",
        Specialization: "General",
        Type: "public",
        url: "https://uob.ac.pk"
    },
    {
        sno: 33,
        city_status: "balochistan",
        University: "University of Loralai",
        Established: "2009",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://uoli.edu.pk"
    },
    {
        sno: 34,
        city_status: "azad-jammu-kashmir",
        University: "University of Azad Jammu and Kashmir",
        Established: "1980",
        Campuses: "Neelum, Jhelum Valley",
        Specialization: "General",
        Type: "public",
        url: "https://ajku.edu.pk"
    },
    {
        sno: 35,
        city_status: "azad-jammu-kashmir",
        University: "Mirpur University of Science and Technology",
        Established: "1980 (2008)",
        Campuses: "Bhimber",
        Specialization: "General",
        Type: "public",
        url: "https://must.edu.pk"
    },
    {
        sno: 36,
        city_status: "gilgit-baltistan",
        University: "Karakoram International University",
        Established: "2002",
        Campuses: "Hunza Valley, Ghizar, Chilas",
        Specialization: "General",
        Type: "public",
        url: "https://www.kiu.edu.pk"
    },
    {
        sno: 37,
        city_status: "gilgit-baltistan",
        University: "Baltistan University",
        Established: "2017",
        Campuses: null,
        Specialization: "General",
        Type: "public",
        url: "https://uobs.edu.pk"
    }
];



for (let item of universities) {
    maintable.innerHTML += 
    `<tr>
        <td class="text-muted small">${item.sno}</td>
        <td class="uni-name"><a href=${item.url}>${item.University}</a></td>
        <td>${item.Established}</td>
        <td>${item.city_status}</td>
        <td class="small">${item.Campuses}</td>
        <td class="small">${item.Specialization}</td>
        <td><span class="badge type-badge badge-public">${item.Type}</span></td>
      </tr>`
}

// console.log(button[0].innerText);

for (let btn of button) {
    btn.addEventListener('click', function() {
            maintable.innerHTML = "";

            for (let item of universities) {
                if(this.textContent == item.city_status){
                maintable.innerHTML += 
                `<tr>
                    <td class="text-muted small">${item.sno}</td>
                    <td class="uni-name"><a href=${item.url}>${item.University}</a></td>
                    <td>${item.Established}</td>
                    <td>${item.city_status}</td>
                    <td class="small">${item.Campuses}</td>
                    <td class="small">${item.Specialization}</td>
                    <td><span class="badge type-badge badge-public">${item.Type}</span></td>
                </tr>`
                }

                if(this.textContent == "All Regions"){
                    maintable.innerHTML += 
                `<tr>
                    <td class="text-muted small">${item.sno}</td>
                    <td class="uni-name"><a href=${item.url}>${item.University}</a></td>
                    <td>${item.Established}</td>
                    <td>${item.city_status}</td>
                    <td class="small">${item.Campuses}</td>
                    <td class="small">${item.Specialization}</td>
                    <td><span class="badge type-badge badge-public">${item.Type}</span></td>
                </tr>`
                }
            }
    });
}






