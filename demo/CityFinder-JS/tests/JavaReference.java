import java.nio.file.*;
import java.util.Base64;
import java.nio.charset.StandardCharsets;
import spa.DecisionProcess;
import cityfind.gasfind.*;
import cityfind.gasfind.que.*;

/** Run the original classes without opening an AWT window. No database or network. */
public class JavaReference {
  public static void main(String[] args) throws Exception {
    Path src=Path.of(args[0]).toAbsolutePath();
    // The original local constructor uses a literal Windows path on every platform.
    // Copy fixtures to a private temporary folder so the original code stays unchanged.
    Path tmp=Files.createTempDirectory("cityfinder-");
    tmp.toFile().deleteOnExit();
    Path root=tmp.resolve("demo");
    System.setProperty("user.dir",root.toString());
    for (String name : new String[]{"houstonXML.txt","austinXML.txt"}) {
      Path target=Path.of(root+"\\src\\"+name);
      if (!Files.exists(target.getParent())) {
        Files.createDirectories(target.getParent());
        root.toFile().deleteOnExit();
        target.getParent().toFile().deleteOnExit();
      }
      Files.copy(src.resolve(name),target);
      target.toFile().deleteOnExit();
    }
    for(int f=1;f<=4;f++)for(int m=0;m<16;m++)for(int p=1;p<=2;p++){
      GasDecisionProcess dp=new GasDecisionProcess("houstonXML.txt");
      dp.reset("houstonXML.txt"); // Clear the static GasTask leftovers from the previous test.
      Q1_GasType q1=(Q1_GasType)dp.getNextQuestion();q1.setUserChoice(f);q1.doAction();
      Q2_AskBrand q2=(Q2_AskBrand)dp.getNextQuestion();q2.setUserChoice(m==0?2:1);q2.doAction();
      if(m>0){
        Q3_ChooseBrands q3=(Q3_ChooseBrands)dp.getNextQuestion();
        q3.setIsChevron((m&1)>0); q3.setIsExxon((m&2)>0);
        q3.setIsShell((m&4)>0);q3.setIsTexaco((m&8)>0);
        q3.isUserResponded=true; q3.doAction();
      }
      Q4_PriceDistance q4=(Q4_PriceDistance)dp.getNextQuestion();
      q4.setUserChoice(p); if(dp.getSizeOfShopList()==0){System.err.println("empty H "+f+" "+m+" "+p);continue;}q4.doAction();
      String header=f+"-"+m+"-"+p+"\t"+Base64.getEncoder().encodeToString(dp.getUserDPH().getBytes(StandardCharsets.UTF_8));
      String hou=String.join(",",dp.getShopListCopy());
      dp.reset("austinXML.txt");
      while(dp.getTaskStatus()!=DecisionProcess.TASK_DONE)dp.getNextQuestion().doAutoAction();
      System.out.println(header+"\t"+hou+"\t"+String.join(",",dp.getShopListCopy()));
    }
  }
}
