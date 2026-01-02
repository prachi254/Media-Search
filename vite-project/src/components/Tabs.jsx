
import {useDispatch} from 'react-redux';
import {  useSelector } from 'react-redux';
import {setActiveTabs } from '../redux/features/searchSlice'
const Tabs = () => {
  const tabs = ['photos', 'videos', 'GIF'] 

  const dispatch = useDispatch()

  const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className="flex gap-5 p-10">
      {tabs.map(function (ele, index) {
        return (
          <button
            className={`${(activeTab==ele ?' bg-emerald-600 ':'bg-gray-500')} transition cursor-pointer active: scale-95 px-5 py-3 rounded uppercase`}
            key={index}
            onClick={() => {
              dispatch(setActiveTabs(ele));
            }}
          >
            {ele}
          </button>
        );
      })}
    </div>
  );
};
export default Tabs;
