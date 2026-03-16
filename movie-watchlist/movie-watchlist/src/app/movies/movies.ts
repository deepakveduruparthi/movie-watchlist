import { Component, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})

export class MoviesComponent implements AfterViewInit {

movies:any[]=[]

movie={
name:'',
genre:'',
rating:'',
status:'Watched'
}

pieChart:any
barChart:any

constructor(private http:HttpClient){
this.getMovies()
}

ngAfterViewInit(){
this.createCharts()
}

getMovies(){
this.http.get<any>('http://localhost:3000/movies')
.subscribe(data=>{
this.movies=data
this.updateCharts()
})
}

addMovie(){

if(!this.movie.name || !this.movie.genre || !this.movie.rating){
alert("Please fill all fields")
return
}

this.http.post<any>('http://localhost:3000/movies', this.movie)
.subscribe((data)=>{

// add instantly to UI
this.movies.push(data)

// reset form
this.movie={
name:'',
genre:'',
rating:'',
status:'Watched'
}

// update charts
this.updateCharts()

})

}

deleteMovie(id:any){

this.http.delete('http://localhost:3000/movies/'+id)
.subscribe(()=>{

// reload movies after delete
this.getMovies()

})

}

createCharts(){

this.pieChart=new Chart("movieChart",{
type:'pie',
data:{
labels:['Watched','Not Watched'],
datasets:[{
data:[0,0],
backgroundColor:['#28a745','#ffc107']
}]
}
})

this.barChart=new Chart("ratingChart",{
type:'bar',
data:{
labels:[],
datasets:[{
label:'Movie Rating',
data:[],
backgroundColor:'#007bff'
}]
}
})

}

updateCharts(){

if(!this.pieChart || !this.barChart){
return
}

const watched=this.movies.filter(m=>m.status==="Watched").length
const notWatched=this.movies.filter(m=>m.status==="Not Watched").length

this.pieChart.data.datasets[0].data=[watched,notWatched]
this.pieChart.update()

this.barChart.data.labels=this.movies.map(m=>m.name)
this.barChart.data.datasets[0].data=this.movies.map(m=>m.rating)
this.barChart.update()

}

trackById(index:any,item:any){
return item._id
}

}